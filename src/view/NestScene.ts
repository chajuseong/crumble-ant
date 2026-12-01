import Phaser from 'phaser';
import type { BattleSim } from '../core/battle';
import type { GameConfig } from '../core/config';
import { deriveStats } from '../core/economy';
import { computeLayout, nestBackButtonRect } from '../core/layout';
import { COLOR, FONT } from './theme';
import { t } from './text';
import { isWorkerRow, nestPanelArea, UpgradePanel } from './upgradePanel';

export interface NestSceneData {
  config: GameConfig;
  /** M10 더미 켬이면 일개미 강화 · 더미 · 지금 일개미 (core 값을 읽기만 — 입력 = BattleScene InputRouter nest 모드) */
  sim?: BattleSim;
  px?: (n: number) => number;
}

/**
 * 개미굴 전체 화면 — placeholder (방 기능은 범위 밖).
 * 전투(BattleScene)는 뒤에서 계속 돈다 (방치).
 * 복귀: [▲ 전투로] 버튼 또는 위로 스와이프 — 판정은 BattleScene의 InputRouter (nest 모드).
 * 이 장면은 그리기만 한다 (입력 객체 없음).
 */
export class NestScene extends Phaser.Scene {
  private data_!: NestSceneData;
  private root!: Phaser.GameObjects.Container;
  private closing = false;
  /** M10 일개미 강화 (그림만 · 버튼 = BattleScene 같은 자리) */
  panel: UpgradePanel | null = null;
  private pileText: Phaser.GameObjects.Text | null = null;
  private workersText: Phaser.GameObjects.Text | null = null;

  constructor() {
    super('nest');
  }

  init(data: NestSceneData): void {
    this.data_ = data;
    this.closing = false;
  }

  create(): void {
    const W = this.scale.width;
    const H = this.scale.height;
    const L = computeLayout(this.data_.config.layout, W, H);

    const g = this.add.graphics();
    const steps = 10;
    for (let i = 0; i < steps; i++) {
      const c = Phaser.Display.Color.Interpolate.ColorWithColor(
        Phaser.Display.Color.ValueToColor(COLOR.nestBg),
        Phaser.Display.Color.ValueToColor(COLOR.nestDeep),
        steps - 1,
        i,
      );
      g.fillStyle(Phaser.Display.Color.GetColor(c.r, c.g, c.b), 1);
      g.fillRect(0, (H / steps) * i, W, H / steps + 1);
    }
    // 굴 단면 느낌의 빈 방 3칸 (placeholder)
    g.fillStyle(0x000000, 0.25);
    for (let i = 0; i < 3; i++) g.fillEllipse(W * (0.3 + 0.2 * i), H * (0.42 + 0.14 * i), W * 0.42, H * 0.08);

    const title = this.add
      .text(W / 2, H * 0.2, t('nest.title'), { fontFamily: FONT, fontSize: `${Math.round((W * 120) / 1080)}px`, color: '#ffe8c2', fontStyle: '900' })
      .setOrigin(0.5);
    const sub = this.add
      .text(W / 2, H * 0.27, t('nest.sub'), {
        fontFamily: FONT,
        fontSize: `${Math.round((W * 44) / 1080)}px`,
        color: '#e0c9a6',
        fontStyle: '500',
        align: 'center',
      })
      .setOrigin(0.5);

    const r = nestBackButtonRect(L);
    const btn = this.add.graphics();
    btn.fillStyle(0x000000, 0.45);
    btn.fillRoundedRect(r.x, r.y, r.w, r.h, (W * 30) / 1080);
    const btnText = this.add
      .text(r.x + r.w / 2, r.y + r.h / 2, t('nest.back'), { fontFamily: FONT, fontSize: `${Math.round(r.h * 0.42)}px`, color: '#ffffff', fontStyle: '900' })
      .setOrigin(0.5);

    this.root = this.add.container(0, 0, [g, title, sub, btn, btnText]);

    // M10 (H-92) 더미 켬 = 준비 중 문구 대신 굴 앞 더미 · 지금 일개미 · 일개미 강화 3줄
    const sim = this.data_.sim;
    this.panel = null;
    this.pileText = null;
    this.workersText = null;
    if (sim?.pileOn && this.data_.px) {
      sub.setVisible(false);
      const style = (k: number, color: string) => ({ fontFamily: FONT, fontSize: `${Math.round((W * k) / 1080)}px`, color, fontStyle: '900' as const, stroke: '#2a1a0c', strokeThickness: Math.round((W * 8) / 1080) });
      this.pileText = this.add.text(W / 2, H * 0.27, '', style(56, '#ffe08a')).setOrigin(0.5);
      this.workersText = this.add.text(W / 2, H * 0.32, '', style(40, '#e0c9a6')).setOrigin(0.5);
      this.root.add([this.pileText, this.workersText]);
      const panel = new UpgradePanel(this, sim, L, this.data_.px, null, 10, { filter: isWorkerRow, mode: 'nest', titleKey: 'nest.workers_title', showReset: false, area: nestPanelArea(L) });
      if (panel.rowCount > 0) {
        this.root.add(panel.root);
        panel.open();
        this.panel = panel;
      } else panel.root.destroy(true);
      this.refreshWorkers();
    }

    // 띠에서 아래로 내려가는 느낌: 아래에서 위로 올라옴
    this.root.y = H;
    this.tweens.add({ targets: this.root, y: 0, duration: 280, ease: 'Cubic.easeOut' });
  }

  update(): void {
    this.refreshWorkers();
    this.panel?.refresh();
  }

  /** M10 더미 양 · 지금 일개미 (마리 · 왕복 초 · 한 번에) — core 값 그대로 */
  private refreshWorkers(): void {
    const sim = this.data_.sim;
    if (!sim || !this.pileText || !this.workersText) return;
    const st = deriveStats(sim.cfg, sim.levels);
    const trip = ((sim.cfg.economy.trip_s ?? 0) * 100) / st.workerSpeedPct;
    this.pileText.setText(t('nest.pile', { n: sim.pile }));
    this.workersText.setText(t('nest.workers', { n: sim.workerCount, s: trip.toFixed(1), c: sim.cfg.economy.carry_cap ?? 0 }));
  }

  /** BattleScene이 closeNest action을 받으면 호출 */
  close(): void {
    if (this.closing) return;
    this.closing = true;
    this.tweens.add({
      targets: this.root,
      y: this.scale.height,
      duration: 220,
      ease: 'Cubic.easeIn',
      onComplete: () => this.scene.stop(),
    });
  }
}
