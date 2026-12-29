import { describe, expect, it } from 'vitest';
import { type BattleEvent, BattleSim } from '../core/battle';
import type { GameConfig } from '../core/config';
import { offlineCheck, offlineOn, offlineReward } from '../core/offline';
import { makeSave, parseSave } from '../core/save';
import { makeConfig } from './helpers';

/** M12 오프라인 보상 (I-37 · Q1 ~ Q5 — docs/dev.md §3-3 「M12 오프라인 규칙」) */
const PER_MIN = [345, 520, 520, 520, 724, 925, 925, 2700];
const cfgOn = (extra?: (c: GameConfig) => void) =>
  makeConfig((c) => {
    c.economy.offline = { max_hours: 8, min_away_s: 60, rate_pct: 50, carry_on: true };
    c.stages.rows.forEach((r, i) => (r.offline_per_min = PER_MIN[i]));
    extra?.(c);
  });
/** 시트 값과 상관없이 끔 (max_hours 빈칸) — 켠 데이터에서도 꺼진 규칙을 봄 */
const cfgOff = () => makeConfig((c) => (c.economy.offline = { min_away_s: 60, rate_pct: 50, carry_on: true, max_hours: null }));
const zero = (c: GameConfig) => Object.fromEntries(c.upgrades.rows.map((r) => [r.upgrade_id, 0]));
const of = (ev: BattleEvent[]) => ev.filter((e) => e.type === 'offline') as Extract<BattleEvent, { type: 'offline' }>[];

describe('M12 offlineReward (core 순수 함수)', () => {
  it('made = floor(초 × 분당 × % ÷ 6000) · 운반 상한 안 걸리면 전부 지갑 (재화량 100%)', () => {
    const c = cfgOn();
    const r = offlineReward(c, { stage: 1, levels: zero(c), pile: 0 }, 3600);
    expect(r.made).toBe(Math.floor((3600 * 345 * 50) / 6000)); // 10350
    expect([r.usedS, r.capped, r.carried, r.deposit, r.pileAfter]).toEqual([3600, false, r.made, r.made, 0]);
  });

  it('최대 시간에서 자름 (capped) · 비운 초는 floor', () => {
    const c = cfgOn();
    const r = offlineReward(c, { stage: 8, levels: zero(c), pile: 0 }, 10 * 3600 + 0.9);
    expect([r.awayS, r.usedS, r.capped]).toEqual([36000, 8 * 3600, true]);
    expect(r.made).toBe(Math.floor((8 * 3600 * 2700 * 50) / 6000));
  });

  it('운반 상한이 걸리면 나머지는 굴 앞 더미 (버리지 않음) · 원래 더미도 같이 나름', () => {
    const c = cfgOn((x) => (x.economy.carry_cap = 1)); // 5마리 × 1 × floor(초 ÷ 4)
    const r = offlineReward(c, { stage: 8, levels: zero(c), pile: 100 }, 3600);
    const total = 100 + r.made;
    expect(r.carried).toBe(Math.floor(3600 / 4) * 1 * 5);
    expect(r.pileAfter).toBe(total - r.carried);
    expect(r.deposit).toBe(r.carried);
  });

  it('carry_on 끔 = 전부 지갑 · 재화량 % = floor', () => {
    const c = cfgOn((x) => {
      x.economy.carry_cap = 1;
      x.economy.offline!.carry_on = false;
    });
    const lv = { ...zero(c), worker_yield: 5 }; // 160%
    const r = offlineReward(c, { stage: 2, levels: lv, pile: 7 }, 3601);
    expect(r.carried).toBe(7 + r.made);
    expect(r.deposit).toBe(Math.floor(((7 + r.made) * 160) / 100));
    expect(r.pileAfter).toBe(0);
  });

  it('마지막 행을 넘는 스테이지 = 마지막 행 · 빈칸 = 0', () => {
    const c = cfgOn();
    expect(offlineReward(c, { stage: 15, levels: zero(c), pile: 0 }, 600).made).toBe(offlineReward(c, { stage: 8, levels: zero(c), pile: 0 }, 600).made);
    c.stages.rows[0]!.offline_per_min = null;
    expect(offlineReward(c, { stage: 1, levels: zero(c), pile: 0 }, 600).made).toBe(0);
  });
});

describe('M12 offlineCheck (시계 = view · core는 숫자만)', () => {
  const c = cfgOn();
  it('꺼짐 · 저장 시각 없음 · 시계 뒤로 · 짧게 · 보상', () => {
    expect(offlineCheck(cfgOff(), 1e6, 0).kind).toBe('off');
    expect(offlineOn(cfgOff())).toBe(false);
    expect(offlineCheck(c, 1e6, undefined).kind).toBe('noRecord');
    expect(offlineCheck(c, 1e6, 1e6 + 1).kind).toBe('clockBack');
    expect(offlineCheck(c, 1e6 + 59_999, 1e6)).toEqual({ kind: 'short', awayS: 59 });
    expect(offlineCheck(c, 1e6 + 60_000, 1e6)).toEqual({ kind: 'reward', awayS: 60 });
  });

  it('받고 바로 저장 (saved_at = 지금) → 새로고침 · 연타 · 숨김 → 보임 = 다시 안 받음', () => {
    const now = 5_000_000_000;
    const saved = now - 3 * 3600_000;
    expect(offlineCheck(c, now, saved).kind).toBe('reward');
    // 받은 직후 저장 = now → 1초 · 59초 뒤 다시 켜도 짧음
    expect(offlineCheck(c, now + 1000, now).kind).toBe('short');
    expect(offlineCheck(c, now + 59_000, now).kind).toBe('short');
  });
});

describe('M12 BattleSim.applyOffline · 저장 saved_at', () => {
  it('지갑 += deposit · 더미 = pileAfter · offline 이벤트 1번', () => {
    const c = cfgOn((x) => (x.economy.carry_cap = 1));
    const sim = new BattleSim(c, 1, { stage: 4, autoAdvance: true, debris: 10, levels: zero(c), pile: 50 });
    sim.drainEvents();
    const r = sim.applyOffline(1800);
    expect(sim.wallet).toBe(10 + r.deposit);
    expect(sim.pile).toBe(r.pileAfter);
    expect(of(sim.drainEvents())).toEqual([{ type: 'offline', awayS: 1800, usedS: 1800, capped: false, made: r.made, deposit: r.deposit, pileAdd: r.pileAfter - 50 }]);
  });

  it('도전 중 = 도전 전 스테이지로 셈 (저장 규칙과 같음)', () => {
    const c = cfgOn();
    const sim = new BattleSim(c, 1, { stage: 7, autoAdvance: false, debris: 0, levels: zero(c) });
    sim.stage.challenging = true;
    const r = sim.applyOffline(600);
    expect(r.made).toBe(Math.floor((600 * PER_MIN[5]! * 50) / 6000)); // st 6
  });

  it('saved_at = view가 준 숫자만 (없으면 칸 없음) · 읽기 = savedAt · 옛 세이브 = 없음', () => {
    const c = cfgOn();
    const sim = new BattleSim(c, 1);
    expect('saved_at' in makeSave(sim)).toBe(false);
    const s = makeSave(sim, 1_700_000_000_123);
    expect(s.saved_at).toBe(1_700_000_000_123);
    expect(parseSave(JSON.stringify(s), c)?.savedAt).toBe(1_700_000_000_123);
    expect(parseSave({ v: 1, debris: 0, upgrades: {}, stage: 1, auto_advance: true }, c)?.savedAt).toBeUndefined();
  });

  it('꺼짐 (max_hours 빈칸) = 오프라인 없음 · 시각을 안 주면 saved_at 칸 없음', () => {
    const c = cfgOff();
    expect(offlineOn(c)).toBe(false);
    expect(offlineCheck(c, 9e12, 1).kind).toBe('off');
    expect('saved_at' in makeSave(new BattleSim(c, 1))).toBe(false); // view가 시각을 안 주면 칸 없음
  });
});
