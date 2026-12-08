import { describe, expect, it } from 'vitest';
import { type BattleEvent, BattleSim } from '../core/battle';
import type { GameConfig } from '../core/config';
import { makeSave, parseSave } from '../core/save';
import { heightOff, makeConfig, pileOff, wavesOff } from './helpers';

/** M9 높이 연출 · 신기록 — 줄인 안 (I-29 · H-95 — docs/dev.md §3-3 높이 규칙) */
type Ev<T extends BattleEvent['type']> = Extract<BattleEvent, { type: T }>;
const of = <T extends BattleEvent['type']>(ev: BattleEvent[], t: T) => ev.filter((e) => e.type === t) as Ev<T>[];
type Inner = { beginJump(kind: 'auto' | 'strong' | 'perfect'): void };
const inner = (sim: BattleSim) => sim as unknown as Inner;

/** 건물 · 과녁 없이 점프만 보게 (높이 판정) */
const cfgH = (extra?: (c: GameConfig) => void) =>
  makeConfig((c) => {
    wavesOff(c);
    pileOff(c);
    heightOff(c); // 켜는 테스트만 켬
    c.battle.targets!.count_max = 0;
    c.battle.strong_jump.mode = 'tap';
    c.battle.defend!.auto_pct = 0;
    c.battle.ant.max_hp = 1e9;
    c.battle.building.spawn_delay_s = 1e9; // 건물 안 나옴 (점프가 막히지 않게)
    c.battle.building.spawn_jitter_ratio = 0;
    c.battle.building.double_pct = 0;
    extra?.(c);
  });
/** 점프 하나 끝까지 (땅에 닿을 때까지) · 이벤트 모음 */
const jump = (sim: BattleSim, kind: 'auto' | 'strong' | 'perfect') => {
  inner(sim).beginJump(kind);
  const out: BattleEvent[] = [];
  for (let i = 0; i < 120 * 6 && !(i > 0 && sim.ant.phase === 'ground'); i++) {
    sim.update(1 / 120);
    out.push(...sim.drainEvents());
  }
  return out;
};
const antH = (sim: BattleSim) => sim.cfg.battle.ant.height_ratio;

describe('M9 완벽 점프 천장 (ceiling_y)', () => {
  it('1 (지금) = 머리 ≤ 1 · 2 = 화면 위로 (강점프 · 자동은 그대로)', () => {
    const apex = (ceil: number, kind: 'auto' | 'strong' | 'perfect') => {
      const sim = new BattleSim(cfgH((c) => (c.battle.jump.ceiling_y = ceil)));
      sim.drainEvents();
      inner(sim).beginJump(kind);
      return sim.ant.apex;
    };
    const sim = new BattleSim(cfgH());
    const raw = sim.stats.jumpHeight * (sim.cfg.battle.strong_jump.perfect_height_mult ?? sim.cfg.battle.strong_jump.height_mult);
    expect(apex(1, 'perfect')).toBeCloseTo(Math.min(raw, 1 - antH(sim)), 9);
    expect(apex(2, 'perfect')).toBeCloseTo(Math.min(raw, 2 - antH(sim)), 9);
    expect(apex(2, 'strong')).toBe(apex(1, 'strong'));
    expect(apex(2, 'auto')).toBe(apex(1, 'auto'));
  });
});

describe('M9 카메라 목표 (core 파생값)', () => {
  it('follow_line 빈칸 = 0 · 0.6 = max(0, 머리 − 0.6)', () => {
    const off = new BattleSim(cfgH());
    off.ant.y = 0.9;
    expect(off.camTarget).toBe(0);
    const on = new BattleSim(cfgH((c) => (c.battle.camera = { follow_line: 0.6 })));
    on.ant.y = 0.2;
    expect(on.camTarget).toBe(0);
    on.ant.y = 0.9;
    expect(on.camTarget).toBeCloseTo(0.9 + antH(on) - 0.6, 6);
  });

  it('탭 = 월드 y (과녁) · 화면 y (링 탭 구역) — 카메라가 올라가도 아래쪽 탭은 링 구역', () => {
    const sim = new BattleSim(cfgH((c) => {
      c.battle.strong_jump.mode = 'timing';
      c.battle.targets!.tap_route = 'state';
    }));
    sim.drainEvents();
    const zone = sim.cfg.battle.strong_timing!.tap_max_y!;
    const reason = () => of(sim.drainEvents(), 'tapIgnored').map((e) => e.reason);
    sim.tapBattle(0.5, zone + 0.5);
    expect(reason()).toEqual(['noChance']); // 화면 위 = 무시 (링 구역 아님)
    sim.tapBattle(0.5, zone + 0.5, zone - 0.01);
    expect(reason()).toEqual(['noBuilding']); // 화면 아래 = 링 구역으로 감 (월드 y는 높아도) — 건물이 없어서 무시
  });
});

describe('M9 최고 높이 신기록 (record)', () => {
  const recCfg = () => cfgH((c) => {
    c.battle.jump.ceiling_y = 2;
    c.battle.record = { min_step: 0.05, debris_per_height: 1000 };
  });

  it('점프 한 번에 한 번 (오르는 동안 여러 번 안 울림) · 같은 높이 다시 = 없음 · 더 높이 = 보너스 round((새 − 이전) × 값)', () => {
    const sim = new BattleSim(recCfg(), 1, { stage: 1, autoAdvance: true, debris: 0, levels: { jump_power: 3 } }); // 점프력 Lv 3 = 완벽 점프 머리 1.16
    sim.drainEvents();
    const w0 = sim.wallet;
    const r1 = of(jump(sim, 'auto'), 'record');
    expect(r1).toHaveLength(1);
    expect(r1[0]!.prev).toBe(0);
    const autoHead = r1[0]!.height;
    expect(Math.abs(autoHead - (sim.stats.jumpHeight + antH(sim)))).toBeLessThan(0.01 + 1e-9); // 고정 스텝 한 칸 안
    expect(of(jump(sim, 'auto'), 'record')).toHaveLength(0); // 같은 높이
    const r2 = of(jump(sim, 'perfect'), 'record');
    expect(r2).toHaveLength(1);
    expect(r2[0]!.height).toBeGreaterThan(1); // 천장 2 = 화면 위
    expect(r2[0]!.bonus).toBe(Math.round((r2[0]!.height - autoHead) * 1000));
    expect(sim.wallet).toBe(w0 + r1[0]!.bonus + r2[0]!.bonus);
    expect(sim.bestHeight).toBe(r2[0]!.height);
  });

  it('min_step 빈칸 = 끔 (이벤트 · 보너스 없음)', () => {
    const sim = new BattleSim(cfgH((c) => (c.battle.record = { min_step: null, debris_per_height: 1000 })));
    sim.drainEvents();
    expect(of(jump(sim, 'perfect'), 'record')).toHaveLength(0);
    expect(sim.bestHeight).toBe(0);
  });

  it('세이브 best_height (켬일 때만) · 읽으면 그대로 · 옛 세이브 = 0 · 끔 = 칸 없음', () => {
    const cfg = recCfg();
    const sim = new BattleSim(cfg);
    sim.drainEvents();
    jump(sim, 'perfect');
    const save = makeSave(sim);
    expect(save.best_height).toBe(sim.bestHeight);
    expect(new BattleSim(cfg, 1, parseSave(JSON.stringify(save), cfg)).bestHeight).toBe(sim.bestHeight);
    const old = { ...save };
    delete old.best_height;
    expect(new BattleSim(cfg, 1, parseSave(JSON.stringify(old), cfg)).bestHeight).toBe(0);
    expect('best_height' in makeSave(new BattleSim(cfgH()))).toBe(false);
  });
});

describe('M9 꺼진 채', () => {
  it('천장 1 · 카메라 · 신기록 빈칸 = 키가 없을 때와 이벤트 · 시각 · 지갑 같음', () => {
    const run = (c: GameConfig) => {
      const sim = new BattleSim(c);
      const out: BattleEvent[] = [];
      for (let i = 0; i < 120 * 90; i++) {
        sim.update(1 / 120);
        out.push(...sim.drainEvents());
      }
      return JSON.stringify(out) + sim.time + sim.wallet;
    };
    const keys = (c: GameConfig) => {
      c.battle.strong_jump.mode = 'timing';
      c.battle.jump.ceiling_y = 1;
      c.battle.camera = { follow_line: null };
      c.battle.record = { min_step: null, debris_per_height: 0 };
    };
    const none = (c: GameConfig) => {
      c.battle.strong_jump.mode = 'timing';
      delete c.battle.jump.ceiling_y;
      delete c.battle.camera;
      delete c.battle.record;
    };
    expect(run(makeConfig(keys))).toBe(run(makeConfig(none)));
  });
});
