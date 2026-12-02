/**
 * M4 강화 · 재화 (I-12 · I-13 · H-17) — 순수 함수 (Phaser · DOM 없음 · Unity 이식 대상).
 * 효과 % = 100 + per_level_pct × Lv (정수) · 비용 = 정수 반복 (Lv 0 → 1 = cost_base, 다음 = floor(이전 × growth / 100))
 * 정수화 시점: 데미지 = floor(기본 × % / 100) · 비용 = 매 Lv floor. 실수 곱은 % ≠ 100일 때만 (Lv 0 = 시트 값 그대로 → M3 결과 그대로)
 */
import type { GameConfig, UpgradeRow, UpgradeStat } from './config';

/** 강화 Lv (upgrade_id → Lv). 읽을 때는 항상 시트 행 순서로 (객체 키 순서에 기대지 않음) */
export type Levels = Record<string, number>;

export function upgradeCost(row: UpgradeRow, lv: number): number {
  let c = row.cost_base;
  for (let i = 0; i < lv; i++) c = Math.floor((c * row.cost_growth_pct) / 100);
  return c;
}

export const levelPct = (row: UpgradeRow, lv: number): number => 100 + row.per_level_pct * lv;
/** M7-E 고정값 강화 (max_hp · auto_defend) — Lv당 +per_level_add (정수 합산) */
export const levelAdd = (row: UpgradeRow, lv: number): number => (row.per_level_add ?? 0) * lv;

export function initialLevels(cfg: GameConfig): Levels {
  const out: Levels = {};
  for (const r of cfg.upgrades.rows) out[r.upgrade_id] = 0;
  return out;
}

/** 강화가 반영된 전투 값 — 시트 원래 값(cfg)은 그대로 */
export interface BattleStats {
  armDamage: number[];
  strikeIntervalS: number;
  /** 자동 점프 최고점 (강점프는 × strong_jump.height_mult) */
  jumpHeight: number;
  /** 상승 속도 — 강화 안 됨 (I-13: 매달려 치는 시간 그대로) */
  riseSpeed: number;
  /** 하강 속도 — 이동속도 강화 (I-13) */
  fallSpeed: number;
  /** M7-E 체력 강화 — battle.ant.max_hp + 이 값 (H-67) */
  hpAdd: number;
  /** M7-E 받치는 힘 % (100 = 강화 없음) */
  pushPct: number;
  /** M7-E 자동 받치기 %p — battle.defend.auto_pct + 이 값 */
  autoDefendAdd: number;
  /** M10 일개미 숫자 + (마리) · 빠르기 % (100 = 그대로) · 재화량 % (100 = 그대로) */
  workerAdd: number;
  workerSpeedPct: number;
  workerYieldPct: number;
}

export function deriveStats(cfg: GameConfig, levels: Levels): BattleStats {
  const lvOf = (stat: UpgradeStat): { row: UpgradeRow; lv: number } | null => {
    const row = cfg.upgrades.rows.find((r) => r.stat === stat);
    return row ? { row, lv: Math.max(0, Math.floor(levels[row.upgrade_id] ?? 0)) } : null;
  };
  const pct = (stat: UpgradeStat): number => {
    const o = lvOf(stat);
    return o ? levelPct(o.row, o.lv) : 100;
  };
  const add = (stat: UpgradeStat): number => {
    const o = lvOf(stat);
    return o ? levelAdd(o.row, o.lv) : 0;
  };
  const b = cfg.battle;
  const mul = (base: number, p: number) => (p === 100 ? base : (base * p) / 100);
  const pAtk = pct('attack_power');
  const pSpd = pct('attack_speed');
  return {
    armDamage: b.arms.map((a) => (pAtk === 100 ? a.damage : Math.floor((a.damage * pAtk) / 100))),
    strikeIntervalS: pSpd === 100 ? b.strike_interval_s : Math.max(b.strike_interval_min_s ?? 0, (b.strike_interval_s * 100) / pSpd),
    jumpHeight: mul(b.jump.height_ratio, pct('jump_power')),
    riseSpeed: b.jump.speed_ratio_per_s,
    fallSpeed: mul(b.jump.speed_ratio_per_s, pct('move_speed')),
    hpAdd: add('max_hp'),
    pushPct: pct('push_power'),
    autoDefendAdd: add('auto_defend'),
    workerAdd: add('worker_count'),
    workerSpeedPct: pct('worker_speed'),
    workerYieldPct: pct('worker_yield'),
  };
}

export type BuyResult = 'ok' | 'short' | 'max' | 'unknown';

/** 살 수 있는가 + 비용 (MAX · 모르는 id면 cost = null) */
export function buyCheck(cfg: GameConfig, levels: Levels, wallet: number, id: string): { result: BuyResult; cost: number | null; level: number } {
  const row = cfg.upgrades.rows.find((r) => r.upgrade_id === id);
  if (!row) return { result: 'unknown', cost: null, level: 0 };
  const level = levels[id] ?? 0;
  if (level >= row.max_level) return { result: 'max', cost: null, level };
  const cost = upgradeCost(row, level);
  return { result: wallet >= cost ? 'ok' : 'short', cost, level };
}

/**
 * M10 오프라인 자리만 (H-92 ⑥ — 이번엔 안 부름): 자리 비운 seconds 동안 일개미가 더미에서 나르는 양 (정수 · floor).
 * 한 왕복 = trip × 100 ÷ 빠르기 % · 한 번에 cap · workers마리 → 나른 양 = min(더미, floor(seconds ÷ 왕복) × cap × workers)
 * 굴에 들어가는 양 = floor(나른 양 × 재화량 % ÷ 100) (일개미마다 floor하는 실제 흐름과 몇 잔해 다를 수 있음 — 오프라인용 어림)
 */
export function offlineCarry(pile: number, seconds: number, workers: number, cap: number, tripS: number, speedPct = 100, yieldPct = 100): { carried: number; deposit: number; left: number } {
  const trip = (tripS * 100) / speedPct;
  const trips = trip > 0 ? Math.floor(seconds / trip) : 0;
  const carried = Math.max(0, Math.min(pile, trips * cap * workers));
  return { carried, deposit: Math.floor((carried * yieldPct) / 100), left: pile - carried };
}
