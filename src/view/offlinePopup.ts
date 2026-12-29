import Phaser from 'phaser';
import type { InputRouter, Rect } from '../core/inputRouter';
import type { Layout } from '../core/layout';
import { FX } from './fx';
import { t } from './text';
import { COLOR, FONT } from './theme';

/**
 * M12 "자리 비운 동안" 팝업 (I-37 · Q4) — 값은 돌아온 순간 core가 이미 넣음 (applyOffline) · 여기는 그리기 · [받기] 연출만.
 * 어두운 덮개 + 받침 판 + 테두리 (L-05) · 화면에 붙음 (카메라와 무관) · InputRouter offline 모드 (버튼만 받음)
 */
const PANEL_W_RATIO = 0.84; // 화면 폭 대비 (모양 상수)
const DIM_ALPHA = 0.55;

export interface OfflineShow {
  awayS: number;
  capped: boolean;
  maxHours: number;
  deposit: number;
  /** 굴 앞 더미에 더해진 양 (0 이하 = 줄 안 보임) */
  pileAdd: number;
}

export class OfflinePopup {
  private root: Phaser.GameObjects.Container | null = null;
  private onClaim: (() => void) | null = null;
  readonly btnRect: Rect;

  constructor(
    private readonly scene: Phaser.Scene,
    private readonly L: Layout,
    private readonly px: (n: number) => number,
    router: InputRouter,
    private readonly depth: number,
  ) {
    const w = L.width * 0.42;
    const h = px(130);
    this.btnRect = { x: (L.width - w) / 2, y: L.height * 0.5 + px(165), w, h };
    router.addButton({ id: 'offline:claim', rect: this.btnRect, mode: 'offline', action: { type: 'claimOffline' }, priority: 100, enabled: () => this.root !== null });
  }

  get isOpen(): boolean {
    return this.root !== null;
  }

  open(v: OfflineShow, onClaim: () => void): void {
    this.close();
    this.onClaim = onClaim;
    const { scene, L, px } = this;
    const cx = L.width / 2;
    const cy = L.height * 0.5;
    const dim = scene.add.rectangle(cx, cy, L.width, L.height, 0x000000, DIM_ALPHA);
    const pw = L.width * PANEL_W_RATIO;
    const ph = px(620);
    const panel = scene.add.graphics();
    panel.fillStyle(COLOR.hudBg, 0.96).fillRoundedRect(cx - pw / 2, cy - ph / 2, pw, ph, px(36));
    panel.lineStyle(px(8), 0xffe08a, 1).strokeRoundedRect(cx - pw / 2, cy - ph / 2, pw, ph, px(36));
    const h = Math.floor(v.awayS / 3600);
    const m = Math.floor((v.awayS % 3600) / 60);
    const txt = (y: number, s: string, size: number, color: string) =>
      scene.add.text(cx, y, s, { fontFamily: FONT, fontSize: `${Math.round(px(size))}px`, color, fontStyle: '900', stroke: '#1b130c', strokeThickness: px(8), align: 'center' }).setOrigin(0.5);
    const kids: Phaser.GameObjects.GameObject[] = [dim, panel];
    kids.push(txt(cy - ph / 2 + px(95), t('offline.title', { h, m }), 66, '#fff8ec'));
    if (v.capped) kids.push(txt(cy - ph / 2 + px(170), t('offline.capped', { h: v.maxHours }), 48, '#ffc9b8'));
    // 내용 = "지갑 +A · 굴 앞 +B" — 더미 + 0이면 앞 줄만 (dev.md §3-7)
    const body = t('offline.body', { a: v.deposit, b: Math.max(0, v.pileAdd) });
    const lines = v.pileAdd > 0 ? body.split(' · ') : [body.split(' · ')[0] ?? body];
    lines.forEach((s, i) => kids.push(txt(cy - px(10) + i * px(100), s, 84, COLOR.popup)));
    const r = this.btnRect;
    const btn = scene.add.graphics();
    btn.fillStyle(COLOR.challenge, 1).fillRoundedRect(r.x, r.y, r.w, r.h, px(28));
    btn.lineStyle(px(6), 0x3b2a1a, 1).strokeRoundedRect(r.x, r.y, r.w, r.h, px(28));
    kids.push(btn, txt(r.y + r.h / 2, t('offline.claim'), 70, '#ffffff'));
    const root = scene.add.container(0, 0, kids).setDepth(this.depth).setScrollFactor(0, 0, true);
    root.setAlpha(0);
    scene.tweens.add({ targets: root, alpha: 1, duration: FX.offline.popup_ms, ease: 'Quad.easeOut' });
    this.root = root;
  }

  /** [받기] — 닫히며 onClaim (HUD 숫자 · 더미 연출) */
  claim(): void {
    const cb = this.onClaim;
    const root = this.root;
    this.root = null;
    this.onClaim = null;
    if (root) this.scene.tweens.add({ targets: root, alpha: 0, duration: FX.offline.popup_ms / 2, onComplete: () => root.destroy(true) });
    cb?.();
  }

  close(): void {
    this.root?.destroy(true);
    this.root = null;
    this.onClaim = null;
  }
}
