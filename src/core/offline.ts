/**
 * M12 오프라인 보상 (I-37 · 대표 Q1 ~ Q5 — docs/dev.md §3-3 「M12 오프라인 규칙」) — 순수 함수 (Phaser · DOM · 시계 없음 · 난수 없음).
 * 시계는 view가 읽고 (지금 · 저장 시각 ms) core는 숫자만 받는다 (Date.now 금지 — Unity 이식 · 서버 시간으로 바꿀 자리).
 * 정수화: 비운 초 = floor(ms ÷ 1000) · 만든 양 = floor(초 × 분당 × % ÷ 6000) · 지갑 = floor(나른 양 × 재화량 % ÷ 100) · 왕복 수 = floor (offlineCarry)
 */
import { type GameConfig, stageRow } from './config';
import { deriveStats, type Levels, offlineCarry } from './economy';

/** 켬 = economy.offline.max_hours 숫자 */
export function offlineOn(cfg: GameConfig): boolean {
  return typeof cfg.economy.offline?.max_hours === 'number';
}

export type OfflineCheck =
  /** 꺼짐 (max_hours 빈칸) */
  | { kind: 'off' }
  /** 저장 시각 없음 (옛 세이브 · 처음) — 이번엔 0 */
  | { kind: 'noRecord' }
  /** 지금 < 저장 시각 (시계를 뒤로) — 0 · view가 저장 시각을 지금으로 고쳐 저장 */
  | { kind: 'clockBack' }
  /** min_away_s 미만 — 아무것도 안 함 */
  | { kind: 'short'; awayS: number }
  | { kind: 'reward'; awayS: number };

/** 돌아왔을 때 무엇을 할지 — nowMs · savedAtMs = view가 잰 벽시계 (ms) */
export function offlineCheck(cfg: GameConfig, nowMs: number, savedAtMs: number | null | undefined): OfflineCheck {
  if (!offlineOn(cfg)) return { kind: 'off' };
  if (typeof savedAtMs !== 'number' || !Number.isFinite(savedAtMs) || !Number.isFinite(nowMs)) return { kind: 'noRecord' };
  const awayMs = nowMs - savedAtMs;
  if (awayMs < 0) return { kind: 'clockBack' };
  const awayS = Math.floor(awayMs / 1000);
  if (awayS < (cfg.economy.offline?.min_away_s ?? 0)) return { kind: 'short', awayS };
  return { kind: 'reward', awayS };
}

export interface OfflineInput {
  /** 세이브 스테이지 (도전 중 저장 = 도전 전 — makeSave 규칙) · 마지막 행을 넘으면 마지막 행 */
  stage: number;
  levels: Levels;
  /** 굴 앞 더미 (짐 포함) */
  pile: number;
}

export interface OfflineResult {
  awayS: number;
  /** 실제로 셈한 초 = min(비운 초, max_hours × 3600) */
  usedS: number;
  /** max_hours에 걸렸나 */
  capped: boolean;
  /** 오프라인 동안 전투가 만든 양 (버리지 않음) */
  made: number;
  /** 일개미가 그동안 나른 양 (더미 + made 중) */
  carried: number;
  /** 지갑에 들어가는 양 = floor(carried × 재화량 % ÷ 100) */
  deposit: number;
  /** 끝난 뒤 굴 앞 더미 = 더미 + made − carried */
  pileAfter: number;
}

/**
 * made = floor(usedS ÷ 60 × offline_per_min × rate_pct ÷ 100) · carry_on + 더미 켬 → offlineCarry(더미 + made, usedS, N, C, T, 빠르기 %, 재화량 %) ·
 * 아니면 전부 나름 · pileAfter = 더미 + made − carried
 */
export function offlineReward(cfg: GameConfig, input: OfflineInput, awayS: number): OfflineResult {
  const o = cfg.economy.offline;
  const maxS = Math.max(0, Math.floor(o?.max_hours ?? 0)) * 3600;
  const away = Math.max(0, Math.floor(awayS));
  const usedS = Math.min(away, maxS);
  const perMin = Math.max(0, Math.floor(stageRow(cfg.stages, input.stage).offline_per_min ?? 0));
  const made = Math.floor((usedS * perMin * (o?.rate_pct ?? 0)) / 6000);
  const stats = deriveStats(cfg, input.levels);
  const e = cfg.economy;
  const pileOn = typeof e.workers === 'number' && typeof e.carry_cap === 'number' && typeof e.trip_s === 'number';
  const pile = pileOn ? Math.max(0, Math.floor(input.pile)) : 0;
  const total = pile + made;
  let carried = total;
  let deposit = Math.floor((total * stats.workerYieldPct) / 100);
  if (pileOn && o?.carry_on) {
    const r = offlineCarry(total, usedS, (e.workers as number) + stats.workerAdd, e.carry_cap as number, e.trip_s as number, stats.workerSpeedPct, stats.workerYieldPct);
    carried = r.carried;
    deposit = r.deposit;
  }
  return { awayS: away, usedS, capped: away > maxS, made, carried, deposit, pileAfter: total - carried };
}
