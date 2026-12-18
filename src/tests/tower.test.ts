import { describe, expect, it } from 'vitest';
import { type BattleEvent, type BuildingState, BattleSim } from '../core/battle';
import { type GameConfig, buildingForStage } from '../core/config';
import { makeConfig, run } from './helpers';

/** M11 탑 건물 — 보너스 관문 (I-36 · H-98 — docs/dev.md §3 「M11 탑 규칙」) */
type Ev<T extends BattleEvent['type']> = Extract<BattleEvent, { type: T }>;
const of = <T extends BattleEvent['type']>(ev: BattleEvent[], t: T) => ev.filter((e) => e.type === t) as Ev<T>[];
type Inner = {
  destroyBuilding(b: BuildingState): void;
  landBuilding(b: BuildingState): void;
  spawnBuilding(): void;
  spawnRng: { state: number };
};
const inner = (sim: BattleSim) => sim as unknown as Inner;

const TOWER = { every_clears: 3, floors: 6, hp_pct: 200, weight_pct: 200, fall_pct: 70, reward_pct: 300 };
const cfgTower = (extra?: (c: GameConfig) => void) =>
  makeConfig((c) => {
    c.battle.tower = { ...TOWER };
    c.battle.ant.max_hp = 1e9;
    extra?.(c);
  });

/** 지금 스테이지 마지막 건물을 바로 깸 (판정만 — 쉼 · 낙하 없이) */
const clearOnce = (sim: BattleSim) => {
  sim.stack = [];
  sim.stage.destroyed = sim.stage.toClear - 1;
  sim.building = null;
  inner(sim).spawnBuilding();
  inner(sim).destroyBuilding(sim.building!);
  return sim.drainEvents();
};
const spawnTower = (sim: BattleSim) => {
  sim.building = null;
  inner(sim).spawnBuilding();
  return { b: sim.building!, ev: sim.drainEvents() };
};

describe('M11 탑 (H-98)', () => {
  it('3번째 클리어 = 클리어 대신 towerWarn · 1 · 2번째는 그냥 클리어', () => {
    const sim = new BattleSim(cfgTower());
    sim.drainEvents();
    expect(of(clearOnce(sim), 'stageClear')).toHaveLength(1);
    expect(of(clearOnce(sim), 'stageClear')).toHaveLength(1);
    const ev = clearOnce(sim);
    expect(of(ev, 'stageClear')).toHaveLength(0);
    expect(of(ev, 'towerWarn')).toEqual([{ type: 'towerWarn', floors: 6 }]);
    expect(sim.towerPending).toBe(true);
    expect(sim.building).toBeNull();
  });

  it('탑 = 그 스테이지 행 × 정수 % · 층 M8 식 · 단독 · 시드 난수 안 씀', () => {
    const sim = new BattleSim(cfgTower());
    sim.towerPending = true;
    sim.stack = [];
    const before = inner(sim).spawnRng.state;
    const { b, ev } = spawnTower(sim);
    expect(inner(sim).spawnRng.state).toBe(before);
    const row = buildingForStage(sim.cfg, sim.stage.stage);
    const hp = Math.floor((row.hp * 200) / 100);
    const per = Math.floor(hp / 6);
    expect(b).toMatchObject({
      buildingId: row.building_id,
      isBoss: true,
      hp,
      maxHp: hp,
      floors: 6,
      weight: (row.weight * 200) / 100,
      fallSpeed: (row.fall_speed * 70) / 100,
      debrisReward: Math.floor((row.debris_reward * 300) / 100),
      landHpCap: row.hp,
    });
    expect(b.floorHp).toEqual([hp - per * 5, per, per, per, per, per]);
    expect(sim.stack).toEqual([]);
    expect(of(ev, 'spawn')[0]).toMatchObject({ tower: true, floors: 6, hp });
  });

  it('탑 깸 = destroy.tower · 클리어 · 셈 0부터', () => {
    const sim = new BattleSim(cfgTower());
    sim.clearsSinceTower = 2;
    sim.towerPending = true;
    sim.stage.destroyed = sim.stage.toClear; // 탑 = 스테이지 건물을 다 깬 뒤
    const st = sim.stage.stage;
    const { b } = spawnTower(sim);
    inner(sim).destroyBuilding(b);
    const ev = sim.drainEvents();
    expect(of(ev, 'destroy')[0]).toMatchObject({ tower: true, debrisReward: b.debrisReward });
    expect(of(ev, 'stageClear')).toEqual([{ type: 'stageClear', stage: st, wasChallenge: false }]);
    expect([sim.clearsSinceTower, sim.towerPending]).toEqual([0, false]);
  });

  it('탑 착지 = 실패 → 머무름 끝에 보너스 없이 클리어 · 데미지 = 기본 HP만큼 상한', () => {
    const sim = new BattleSim(cfgTower());
    sim.clearsSinceTower = 2;
    sim.towerPending = true;
    sim.stage.destroyed = sim.stage.toClear;
    const st = sim.stage.stage;
    const { b } = spawnTower(sim);
    const hp0 = sim.ant.hp;
    inner(sim).landBuilding(b);
    const ev = sim.drainEvents();
    const dmg = Math.ceil(b.landHpCap! * sim.cfg.battle.landing_damage_coeff);
    expect(b.hp).toBeGreaterThan(b.landHpCap!);
    expect(of(ev, 'land')[0]).toMatchObject({ tower: true, damage: dmg, antHp: hp0 - dmg });
    expect(of(ev, 'destroy')).toHaveLength(0);
    expect(of(ev, 'stageClear')).toHaveLength(0); // 착지 머무름 동안은 탑 그대로 (착지가 보이게)
    expect(sim.building).toBe(b);
    const after = run(sim, sim.cfg.battle.building.landed_linger_s + 0.05);
    expect(of(after, 'stageClear')).toEqual([{ type: 'stageClear', stage: st, wasChallenge: false }]);
    expect([sim.clearsSinceTower, sim.towerPending]).toEqual([0, false]);
  });

  it('탑 착지로 쓰러짐 = 클리어 없음 · 지금 후퇴 그대로 · 대기 탑 취소', () => {
    const sim = new BattleSim(cfgTower((c) => (c.battle.ant.max_hp = 1)));
    sim.clearsSinceTower = 2;
    sim.towerPending = true;
    const { b } = spawnTower(sim);
    inner(sim).landBuilding(b);
    const ev = sim.drainEvents();
    expect(of(ev, 'antDown')).toHaveLength(1);
    expect(of(ev, 'stageClear')).toHaveLength(0);
    run(sim, sim.cfg.battle.ant.down_duration_s + 0.1);
    expect(sim.towerPending).toBe(false);
    expect(sim.clearsSinceTower).toBe(2); // 셈 그대로 → 다음 클리어에 다시 탑
  });

  it('꺼짐 (every_clears 빈칸) = 셈 · 경고 없음 · 이벤트에 tower 키 없음', () => {
    const sim = new BattleSim(makeConfig((c) => (c.battle.tower = { ...TOWER, every_clears: null })));
    sim.drainEvents();
    for (let i = 0; i < 4; i++) {
      const ev = clearOnce(sim);
      expect(of(ev, 'towerWarn')).toHaveLength(0);
      expect(of(ev, 'stageClear')).toHaveLength(1);
      expect(ev.some((e) => 'tower' in e)).toBe(false);
    }
    expect(sim.clearsSinceTower).toBe(0);
  });
});
