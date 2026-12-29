/**
 * M4 저장 읽고 쓰기 (브라우저) — 형식 · 검증은 core/save.ts. 못 쓰는 환경이면 조용히 새로 시작 (게임은 그대로 돎).
 * 저장 시점 = deposit · upgrade · stageStart · 화면을 떠날 때 · 1초에 한 번 이하 (H-17 ③) · M12 = 오프라인 보상을 넣은 직후 · 저장마다 saved_at (Date.now)
 */
import type { BattleSim, BattleStart } from '../core/battle';
import type { GameConfig } from '../core/config';
import { makeSave, parseSave, SAVE_BAD_KEY, SAVE_KEY } from '../core/save';

/** 저장 읽기 — 없으면 null · 깨졌으면 원본을 .save.bad로 옮기고 null (덮어써서 잃지 않게) */
export function loadStart(cfg: GameConfig): BattleStart | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw === null) return null;
    const start = parseSave(raw, cfg);
    if (!start) {
      localStorage.setItem(SAVE_BAD_KEY, raw);
      localStorage.removeItem(SAVE_KEY);
    }
    return start;
  } catch {
    return null;
  }
}

export class SaveWriter {
  private last = -Infinity;
  /** M12 마지막으로 쓴 saved_at (벽시계 ms · Date.now — view만) · 아직 안 썼으면 읽어 온 값 */
  savedAt: number | null = null;
  private dirty = false;
  constructor(
    private readonly sim: BattleSim,
    readonly enabled: boolean,
    private readonly minGapMs = 1000,
  ) {}

  /** 저장할 일이 생김 — nowMs = 벽시계 (1초에 한 번 이하로 묶음) */
  request(nowMs: number): void {
    this.dirty = true;
    if (nowMs - this.last >= this.minGapMs) this.flush(nowMs);
  }

  /** 묶여 있던 저장을 내보냄 (매 프레임 · 화면을 떠날 때) */
  tick(nowMs: number): void {
    if (this.dirty && nowMs - this.last >= this.minGapMs) this.flush(nowMs);
  }

  flush(nowMs = 0): void {
    if (!this.enabled) return;
    this.dirty = false;
    this.last = nowMs;
    const at = Date.now(); // M12 saved_at — 시계는 view만 읽음 (core는 숫자만)
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(makeSave(this.sim, at)));
      this.savedAt = at;
    } catch {
      /* 저장 못 하는 환경 — 다음에 새로 시작 */
    }
  }

  /** 테스트 빌드 [기록 지우기] — 지우고 다시 불러옴 */
  static reset(): void {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch {
      /* 무시 */
    }
  }
}
