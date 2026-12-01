import { describe, expect, it } from 'vitest';
import { type BattleEvent, type BuildingState, BattleSim } from '../core/battle';
import type { GameConfig, UpgradeRow } from '../core/config';
import { offlineCarry } from '../core/economy';
import { makeSave, parseSave } from '../core/save';
import { makeConfig, pileOff, wavesOff } from './helpers';

/** M10 굴 앞 더미 · 일개미 왕복 (I-31 · H-92 — docs/dev.md §3-3 규칙) */
type Ev<T extends BattleEvent['type']> = Extract<BattleEvent, { type: T }>;
const of = <T extends BattleEvent['type']>(ev: BattleEvent[], t: T) => ev.filter((e) => e.type === t) as Ev<T>[];
const inner = (sim: BattleSim) => sim as unknown as { strike(b: BuildingState, s: 'auto'): void; spawnBuilding(): void };

const row = (upgrade_id: string, stat: UpgradeRow['stat'], per_level_pct: number, per_level_add: number): UpgradeRow => ({
  upgrade_id,
  name: upgrade_id,
  stat,
  per_level_pct,
  per_level_add,
  max_level: 5,
  cost_base: 1,
  cost_growth_pct: 100,
  sort: 50 + per_level_pct + per_level_add,
});
/** 더미 켬 (시트와 상관없이) · 일개미 강화 3행 · 판정만 */
const pileCfg = (workers = 2, cap = 20, trip = 4, extra?: (c: GameConfig) => void) =>
  makeConfig((c) => {
    Object.assign(c.economy, { workers, carry_cap: cap, trip_s: trip });
    c.upgrades.rows = c.upgrades.rows.filter((r) => !r.stat.startsWith('worker_')); // 시트 행과 상관없이
    c.upgrades.rows.push(row('worker_count', 'worker_count', 0, 1), row('worker_speed', 'worker_speed', 10, 0), row('worker_yield', 'worker_yield', 12, 0));
    c.battle.targets!.count_max = 0;
    c.battle.strong_jump.mode = 'tap';
    c.battle.defend!.auto_pct = 0;
    c.battle.ant.max_hp = 1e9;
    wavesOff(c);
    c.stages.pool = c.stages.rows.map((r) => ({ stage: r.stage, building_id: r.building_id, weight: 1, floors_min: 1, floors_max: 1 })); // 1층 (한 번에 깸)
    extra?.(c);
  });
const tick = (sim: BattleSim, seconds: number) => {
  const out: BattleEvent[] = [];
  for (let i = 0; i < Math.round(seconds * 120); i++) {
    sim.update(1 / 120);
    out.push(...sim.drainEvents());
  }
  return out;
};
/** 건물 하나 깸 (데미지 = HP) — 보상을 돌려줌 */
const destroyOne = (sim: BattleSim): number => {
  sim.building = null;
  inner(sim).spawnBuilding();
  const b = sim.building!;
  sim.stats.armDamage = sim.stats.armDamage.map(() => b.hp);
  inner(sim).strike(b, 'auto');
  return of(sim.drainEvents(), 'destroy')[0]!.debrisReward;
};

describe('M10 더미 · 왕복 (H-92 ①)', () => {
  it('파괴 → 더미 += 보상 (바로 · 운반 예약 없음)', () => {
    const sim = new BattleSim(pileCfg());
    sim.drainEvents();
    const r = destroyOne(sim);
    expect(sim.pile).toBe(r);
    expect(sim.carrying).toHaveLength(0);
  });

  it('번호 순 · 짐 = min(C, 더미) · 왕복 절반에 deposit (index · count) · 왕복 끝 = 다시 짐', () => {
    const sim = new BattleSim(pileCfg(2, 20, 4));
    sim.drainEvents();
    sim.pile = 50;
    tick(sim, 1 / 120); // 한 스텝: 일개미 0 = 20 · 1 = 20 → 더미 10
    expect(sim.workers.map((w) => w.load)).toEqual([20, 20]);
    expect(sim.pile).toBe(10);
    const ev = of(tick(sim, 2), 'deposit'); // 절반 (2초) = 굴 안
    expect(ev.map((d) => [d.amount, d.index, d.count])).toEqual([[20, 0, 2], [20, 1, 2]]);
    expect(sim.pile).toBe(10); // 돌아오는 중
    tick(sim, 2.01); // 왕복 끝 → 0번이 남은 10을 집음
    expect(sim.workers[0]!.load).toBe(10);
    expect(sim.pile).toBe(0);
  });

  it('빠르기 % = 왕복 짧아짐 · 재화량 % = floor(짐 × % ÷ 100) · 숫자 강화 = 산 순간 한 마리 더', () => {
    const sim = new BattleSim(pileCfg(1, 25, 4));
    sim.drainEvents();
    sim.wallet = 100;
    expect(sim.buyUpgrade('worker_speed')).toBe('ok'); // 110% → 4 × 100 ÷ 110
    expect(sim.buyUpgrade('worker_yield')).toBe('ok'); // 112%
    expect(sim.buyUpgrade('worker_count')).toBe('ok'); // 2마리
    expect(sim.workerCount).toBe(2);
    sim.pile = 25;
    tick(sim, 1 / 120);
    expect(sim.workers).toHaveLength(2);
    expect(sim.workers[0]!.trip).toBeCloseTo((4 * 100) / 110, 5);
    const d = of(tick(sim, 2), 'deposit');
    expect(d).toHaveLength(1);
    expect(d[0]!.amount).toBe(Math.floor((25 * 112) / 100));
  });

  it('더미는 버리지 않음 — 후퇴 · 스테이지가 바뀌어도 그대로', () => {
    const sim = new BattleSim(pileCfg(1, 1, 100));
    sim.drainEvents();
    destroyOne(sim);
    destroyOne(sim);
    const left = sim.pile + sim.workers.reduce((t, w) => t + w.load, 0);
    (sim as unknown as { startStage(n: number, r: string): void }).startStage(1, 'restart');
    expect(sim.pile + sim.workers.reduce((t, w) => t + w.load, 0)).toBe(left);
  });
});

describe('M10 세이브 (H-92 ②)', () => {
  it('더미 켬 = pile = 더미 + 굴에 안 넣은 짐 · 읽으면 그대로 · 옛 세이브 (칸 없음) = 0', () => {
    const cfg = pileCfg(2, 20, 4);
    const sim = new BattleSim(cfg);
    sim.drainEvents();
    sim.pile = 70;
    tick(sim, 1 / 120); // 40 들고 감 · 30 남음
    const save = makeSave(sim);
    expect(save.pile).toBe(70);
    const back = new BattleSim(cfg, 1, parseSave(JSON.stringify(save), cfg));
    expect(back.pile).toBe(70);
    const old = { ...save };
    delete old.pile;
    expect(new BattleSim(cfg, 1, parseSave(JSON.stringify(old), cfg)).pile).toBe(0);
  });

  it('더미 끔 = 세이브에 pile 칸 없음 (지금 모양 그대로)', () => {
    const sim = new BattleSim(makeConfig(pileOff));
    expect('pile' in makeSave(sim)).toBe(false);
  });
});

describe('M10 꺼진 채 · 오프라인 자리', () => {
  it('economy.workers 빈칸 = 지금 운반 길 — 이벤트 · 시각 같음 (강화 행 · 키가 없을 때와)', () => {
    const run = (c: GameConfig) => {
      const sim = new BattleSim(c);
      const out: BattleEvent[] = [];
      for (let i = 0; i < 120 * 90; i++) {
        sim.update(1 / 120);
        out.push(...sim.drainEvents());
      }
      return JSON.stringify(out) + sim.time + sim.wallet;
    };
    const keys = (c: GameConfig) => Object.assign(c.economy, { workers: null, carry_cap: null, trip_s: null });
    const none = (c: GameConfig) => {
      delete c.economy.workers;
      delete c.economy.carry_cap;
      delete c.economy.trip_s;
    };
    expect(run(makeConfig(keys))).toBe(run(makeConfig(none)));
    expect(new BattleSim(makeConfig(keys)).pileOn).toBe(false);
  });

  it('offlineCarry (자리만 · 안 부름) = min(더미, 왕복 수 × C × N) · 재화량 floor', () => {
    expect(offlineCarry(1000, 10, 5, 20, 4)).toEqual({ carried: 200, deposit: 200, left: 800 });
    expect(offlineCarry(100, 60, 5, 20, 4, 100, 112)).toEqual({ carried: 100, deposit: 112, left: 0 });
    expect(offlineCarry(1000, 3.9, 5, 20, 4).carried).toBe(0);
  });
});
