import Phaser from 'phaser';
import { BattleSim, type BattleEvent, type BattleStart } from '../core/battle';
import type { GameConfig } from '../core/config';
import { type InputAction, InputRouter } from '../core/inputRouter';
import { battleToScreenY, computeLayout, type Layout, nestBackButtonRect } from '../core/layout';
import { AntView } from './antView';
import { ART_FILE_URLS, artTextureKey } from './artFiles';
import { createArtPanel } from './artPanel';
import { ART_DATA, type ArtPlan, type ArtSettings, defendArtFiles, loadArtSettings, neededFiles, resolveArtPlan } from './artPlan';
import { type BuildingArt, BuildingView } from './buildingView';
import { ENV_DATA, type EnvPlan, envStatusText, neededEnvFiles, resolveEnvPlan } from './envPlan';
import { StripView } from './stripView';
import { TouchView } from './touchView';
import { COLOR, FONT } from './theme';
import { hasText, t } from './text';
import { FX, type FxToggles, loadToggles } from './fx';
import { createFxPanel } from './fxPanel';
import { createCheatPanel } from './cheatPanel';
import { HitstopClock } from './hitstop';
import { floorHitstopMs, floorScale, floorShake } from './floorFeel';
import { dropsChunks, hitstopMs, impactScale, type StrikeKind, strikeKind } from './hitFeel';
import { hitSoundTurn, lightFx, loadSpeed, nextSpeed, saveSpeed } from './speed';
import { SaveWriter } from './saveStore';
import { OfflinePopup } from './offlinePopup';
import { offlineCheck } from '../core/offline';
import { isWorkerRow, nestPanelArea, UpgradePanel } from './upgradePanel';
import { buyCheck } from '../core/economy';
import { Sfx } from './sfx';
import type { NestScene } from './NestScene';

export interface BattleSceneData {
  config: GameConfig;
  startStage: number;
  debug: boolean;
  /** M4 저장에서 읽은 시작 상태 (없으면 새로 시작) */
  start?: BattleStart | null;
  /** M4 저장 켜기 (?stage 디버그 시작이면 끔 — 저장을 덮어쓰지 않게) */
  save?: boolean;
  /** M7-E ?cheat — 치트 패널 ([프로토만]) */
  cheat?: boolean;
}

interface Debris {
  /** 도형 조각 · M6 파편 그림 */
  obj: Phaser.GameObjects.Rectangle | Phaser.GameObjects.Image;
  vx: number;
  vy: number;
  spin: number;
  restTimer: number | null;
  /** 이 조각을 나르는 일개미 팝업 숫자 (연출) */
  amount: number;
}

const DEPTH = {
  sky: 0,
  battleInput: 5,
  building: 10,
  ant: 20,
  ground: 30,
  strip: 40,
  stripInput: 45,
  menu: 50,
  hud: 60,
  challenge: 70,
  fx: 80,
  debug: 90,
} as const;

// 하단 메뉴 — 문구 키 · [굴]은 개미굴 진입 (H-01 #9 · 기획서 v0.4 §6)
const MENU = [
  { key: 'menu.upgrade', nest: false },
  { key: 'menu.equip', nest: false },
  { key: 'menu.nest', nest: true },
  { key: 'menu.shop', nest: false },
] as const;
/** 그림 상수(px)는 PR #2의 1080폭 기준값 — 지금 프레임 폭에 비례해 줄인다 (view 전용) */
const DESIGN_WIDTH = 1080;
/** M9 먼 땅 그라데이션 높이 (1080폭 px — 그림 모양 상수) */
const FAR_GROUND_H = 260;
/** M9 "신기록!" 맨 위 자리 = 전투 구역 위에서 이만큼 아래 (1080폭 px — HUD · 높이 표시와 안 겹침) */
const RECORD_TOP_GAP = 260;
/** M11 올려다보기 — 탑 꼭대기를 화면 위에서 이만큼 (전투 구역 높이 비율) 아래에 */
const PEEK_TOP_RATIO = 0.85;

export class BattleScene extends Phaser.Scene {
  private cfg!: GameConfig;
  private sim!: BattleSim;
  private L!: Layout;
  private debug = false;
  private cheatOn = false;

  private ant!: AntView;
  private buildingView: BuildingView | null = null;
  private buildingViewId = -1;
  /** M8-W 줄 위 건물 그림 (core stack 순서와 상관없이 id로 찾음 — 그리기만) */
  private stackViews: { id: number; view: BuildingView }[] = [];
  private waveMore: Phaser.GameObjects.Text | null = null;
  /** M6 지금 건물 뷰의 건물 테이블 PK (파괴 뒤에도 파편 그림을 고르려고 — core 값을 기억만) */
  private buildingViewRow: string | null = null;
  private strip!: StripView;
  private debris: Debris[] = [];
  private clouds: Phaser.GameObjects.Ellipse[] = [];

  private hudStage!: Phaser.GameObjects.Text;
  private hudPips!: Phaser.GameObjects.Graphics;
  private hudHpFill!: Phaser.GameObjects.Rectangle;
  private hudHpText!: Phaser.GameObjects.Text;
  private hudAuto!: Phaser.GameObjects.Text;
  private challengeBtn!: Phaser.GameObjects.Container;
  private challengeSub!: Phaser.GameObjects.Text;
  private toast: Phaser.GameObjects.Container | null = null;
  // ── M9 카메라 · 높이 · 신기록 (H-95 — 카메라 목표 = core camTarget · 움직임만 여기) ──
  private camOn = false;
  /** 지금 그린 카메라 높이 (전투 구역 높이 단위 · 0 = 지금 화면) */
  private camCur = 0;
  private camLock = 0;
  private farGround: Phaser.GameObjects.Graphics | null = null;
  private heightText: Phaser.GameObjects.Text | null = null;
  private recordLine: Phaser.GameObjects.Graphics | null = null;
  private recordLabel: Phaser.GameObjects.Text | null = null;
  private recordDrawn = -1;
  // ── M11 탑 올려다보기 (H-98 — view만 · core camTarget 그대로) ──
  /** 올려다보기 지난 벽시계 ms (null = 안 함) */
  private peekMs: number | null = null;
  private debugText: Phaser.GameObjects.Text | null = null;
  // ── M12 오프라인 (I-37 — 값 = core applyOffline · 여기는 시계 읽기 · 팝업 · 숫자 연출만) ──
  private offlinePopup!: OfflinePopup;
  private offlineQueue: Extract<BattleEvent, { type: 'offline' }>[] = [];
  /** 팝업 · [받기] 연출 동안 HUD 잔해 · 굴 앞 더미 그림에서 빼 둘 양 (core 값은 이미 들어감 — Q4) */
  private hudHold = 0;
  private pileHold = 0;

  private router!: InputRouter;
  private readonly menuGfx = new Map<string, Phaser.GameObjects.Graphics>();
  private wasDown = false;
  private frames = 0;
  // ── M2 타격감 (I-10) — 끄면 M1 모습 그대로 ──
  private fxOn!: FxToggles;
  private readonly hitstop = new HitstopClock();
  private readonly sfx = new Sfx();
  private comboText: Phaser.GameObjects.Text | null = null;
  private comboHideAt = 0;
  /** M2 연출 객체 · 호출 수 (전부 끔이면 0이어야 함 — 완료 조건 ③) */
  fxCount = 0;
  private scaleK = 1;
  // ── M3-E 배속 (I-17 · H-28) — view만 들고 있음, core는 dt × 배속만 받음 ──
  speed = 1;
  private speedText!: Phaser.GameObjects.Text;
  private speedBg!: Phaser.GameObjects.Rectangle;
  /** M7-E 배속 > targets.max_speed 안내 "과녁 ×1" */
  private speedHint: Phaser.GameObjects.Text | null = null;
  /** setSpeed를 한 번 이상 불렀는가 (처음 켤 때 토스트) · 처음 토스트 기다리는 안정 프레임 수 (null = 안 기다림) */
  private speedShown = false;
  private speedToastWait: number | null = null;

  /** H-76 "과녁은 ×1에서만" 토스트 */
  private showSpeedToast(): void {
    const ms = (FX as typeof FX & { targets_x1?: { toast_ms?: number } }).targets_x1?.toast_ms;
    this.showToast(t('toast.targets_x1'), '#ffe08a', ms, true);
  }
  /** 실제 배속 (게임 시간 ÷ 벽시계 — 느린 기기에서 상한에 걸리는지 · ?debug) */
  private realSpeed = 1;
  // ── M4 강화 · 재화 · 저장 (I-12 · H-17) ──
  private hudDebris!: Phaser.GameObjects.Text;
  upgradePanel!: UpgradePanel;
  /** M10 개미굴 일개미 강화 — 입력만 (더미 켬일 때) */
  private nestPanel: UpgradePanel | null = null;
  private nestDot: Phaser.GameObjects.Arc | null = null;
  private saver!: SaveWriter;
  // ── M3 아트 (I-11 · H-12) — 그림이 없거나 끄면 도형 (= M2 화면) ──
  private artSettings!: ArtSettings;
  /** 지금 그리는 계획 (smoke · 검수용으로 읽음) */
  artPlan!: ArtPlan;
  /** 실제로 텍스처가 올라간 그림 파일 이름 */
  artLoaded: string[] = [];
  // ── M6 건물 · 배경 · 파괴 그림 (H-42) — 끄거나 파일 없음 = 지금 도형 ──
  /** 지금 그리는 계획 (smoke · 검수용으로 읽음) */
  envPlan!: EnvPlan;
  private skyImage: Phaser.GameObjects.Image | null = null;
  private groundGfx: Phaser.GameObjects.Graphics | null = null;
  private envLoading = false;
  // ── M7 터치 과녁 · 타이밍 원 (I-23 · H-51) — 그리기만 (판정 = core) ──
  touch!: TouchView;
  /** H-61 기회 예고 "!" · 아래 절반 밝힘 · "탭!" 안내 (그림만) */
  private alert: Phaser.GameObjects.Text | null = null;
  private zoneGlow: Phaser.GameObjects.Rectangle | null = null;
  private hintShown = false;
  /** PR #2 1080폭 기준 px → 지금 프레임 px */
  private px(n: number): number {
    return n * this.scaleK;
  }

  constructor() {
    super('battle');
  }

  init(data: BattleSceneData): void {
    this.cfg = data.config;
    this.debug = data.debug;
    this.cheatOn = data.cheat ?? false;
    this.sim = new BattleSim(this.cfg, data.startStage, data.start ?? null);
    this.saver = new SaveWriter(this.sim, data.save ?? false);
    this.saver.savedAt = data.start?.savedAt ?? null; // M12 읽어 온 saved_at
    this.L = computeLayout(this.cfg.layout, this.scale.width, this.scale.height);
    this.router = new InputRouter(this.L, this.cfg.input);
    this.scaleK = this.L.width / DESIGN_WIDTH;
    this.fxOn = loadToggles();
    this.artSettings = loadArtSettings();
    this.menuGfx.clear();
  }

  /** art/game 그림 불러오기 — 목록(빌드에 묶인 파일)에 있는 것만. 못 읽은 파일은 텍스처가 없어서 폴백 */
  preload(): void {
    for (const file of neededFiles()) {
      const url = ART_FILE_URLS[file];
      if (url && !this.textures.exists(artTextureKey(file))) this.load.image(artTextureKey(file), url);
    }
    // M3-D 충격 별 그림 (있으면 — 없으면 도형 별)
    const impact = ART_DATA.config.impact_file;
    if (impact && ART_FILE_URLS[impact] && !this.textures.exists(artTextureKey(impact))) this.load.image(artTextureKey(impact), ART_FILE_URLS[impact]);
    // M7-E 받쳐! 과녁 그림 (있으면 — 없으면 도형)
    for (const file of defendArtFiles()) if (ART_FILE_URLS[file] && !this.textures.exists(artTextureKey(file))) this.load.image(artTextureKey(file), ART_FILE_URLS[file]);
    // M6: 켬일 때만 시작에 읽음 (약 6MB — [프로토만] H-42 Q6). 끔이면 지금처럼 안 읽음 · [ART]에서 켜면 그때 읽음
    if (this.artSettings.env) this.queueEnvFiles();
  }

  /** M6 그림 읽기 예약 — 목록(빌드에 묶인 파일)에 있고 아직 안 올라간 것만. 반환 = 예약한 수 */
  private queueEnvFiles(): number {
    let n = 0;
    for (const file of neededEnvFiles()) {
      const url = ART_FILE_URLS[file];
      if (url && !this.textures.exists(artTextureKey(file))) {
        this.load.image(artTextureKey(file), url);
        n++;
      }
    }
    return n;
  }

  /** M6 계획 다시 세우고 하늘 · 띠 · 지면 선 · 지금 건물에 적용 ([ART] 바꿀 때마다) */
  private applyEnv(): void {
    const on = this.artSettings.env;
    if (on && !this.envLoading && this.queueEnvFiles() > 0) {
      // [ART]에서 켰는데 아직 안 읽음 → 읽은 뒤 다시
      this.envLoading = true;
      this.load.once('complete', () => {
        this.envLoading = false;
        this.applyEnv();
      });
      this.load.start();
    }
    const loaded = new Set(neededEnvFiles().filter((f) => this.textures.exists(artTextureKey(f))));
    this.envPlan = resolveEnvPlan(ENV_DATA, on, loaded);
    const p = this.envPlan;
    // 하늘: 전체 화면 한 장 (도형 하늘 위) · 도형 구름 숨김
    this.skyImage?.destroy();
    this.skyImage = null;
    if (p.sky) this.skyImage = this.add.image(this.L.width / 2, this.L.height / 2, artTextureKey(p.sky)).setDisplaySize(this.L.width, this.L.height).setDepth(DEPTH.sky);
    for (const c of this.clouds) c.setVisible(!p.sky);
    // 띠: 덤불 = 하늘 바로 위 (건물 · 개미 뒤) · 땅 = 띠 레이어 · 지면 선 숨김
    if (p.strip) {
      const key = artTextureKey(p.strip.file);
      const src = this.textures.get(key).getSourceImage() as HTMLImageElement;
      const c = this.textures.getPixel(Math.floor(src.width / 2), src.height - 1, key);
      const fill = c ? Phaser.Display.Color.GetColor(c.red, c.green, c.blue) : COLOR.soil;
      this.strip.setArt({ key, groundRatio: p.strip.groundRatio, burrowX: p.strip.burrowX, fillColor: fill, popupY: p.strip.popupY }, DEPTH.sky + 1);
    } else this.strip.setArt(null, DEPTH.sky + 1);
    this.groundGfx?.setVisible(!p.strip);
    this.fixUi(); // M9 새로 만든 하늘 · 띠 그림 = 고정
    // 지금 떨어지는 건물을 새 계획으로 다시 (HP · 위치는 core 값 그대로)
    if (this.buildingView && this.sim.building) {
      this.removeBuildingView(false);
      this.createBuildingView();
      // M8-W 줄 위 건물도 새 그림으로
      this.clearStackViews();
      for (const u of this.sim.stack) this.addStackView(u.id, u.floorMax.slice(u.floors - u.floorHp.length));
    }
  }

  private buildingArt(buildingId: string, tower = false): BuildingArt | null {
    const a = this.envPlan?.buildings[buildingId];
    return a
      ? { key: artTextureKey(a.file), pivotY: a.pivotY, drawW: a.drawW * (tower ? FX.tower.draw_w : 1), tint: a.tint, cutRoof: a.cutRoof, floorKeys: a.floors ? { base: artTextureKey(a.floors.base), mid: artTextureKey(a.floors.mid), roof: artTextureKey(a.floors.roof) } : null }
      : null;
  }

  private createBuildingView(): void {
    const b = this.sim.building;
    if (!b) return;
    const bw = this.cfg.battle.building.width_ratio * this.L.width;
    const bh = this.cfg.battle.building.height_ratio * this.L.battle.height;
    // M8 층: 남은 층만 다시 그림 ([ART] 바꿀 때)
    this.buildingView = new BuildingView(this, this.L.width / 2, battleToScreenY(this.L, b.y), bw, bh, b.id, b.maxHp, this.buildingArt(b.buildingId, b.isBoss), b.floorMax.slice(b.floors - b.floorHp.length), b.isBoss ? FX.tower.height_mult : 1);
    this.buildingView.pxScale = this.scaleK;
    this.buildingView.root.setDepth(DEPTH.building);
    this.buildingView.setCrackSteps(FX.crack.steps);
    this.syncBuildingHp(b);
    this.buildingViewId = b.id;
    this.buildingViewRow = b.buildingId;
  }

  private applyArt(): void {
    this.artLoaded = neededFiles().filter((f) => this.textures.exists(artTextureKey(f)));
    this.artPlan = resolveArtPlan(ART_DATA, this.artSettings, new Set(this.artLoaded));
    this.ant.setArt(this.artPlan);
  }

  create(): void {
    const { L, cfg } = this;
    this.drawSky();
    this.drawGround();

    // 개미
    const antH = cfg.battle.ant.height_ratio * L.battle.height;
    const antW = cfg.battle.ant.width_ratio * L.width;
    this.ant = new AntView(this, L.width / 2, L.groundY, antW, antH);
    this.ant.root.setDepth(DEPTH.ant);
    this.ant.windupS = cfg.battle.jump.windup_s ?? 0; // M5

    // 땅속 띠 + 메뉴
    this.strip = new StripView(this, cfg.strip, L.strip, L.width);
    this.strip.setPileMode(this.sim.pileOn); // M10 더미 켬 = core 일개미
    this.strip.layer.setDepth(DEPTH.strip);
    this.touch = new TouchView(this, L, (n) => this.px(n), DEPTH.fx - 2);
    const ac = ART_DATA.config;
    const tex = (f: string | null | undefined) => (f && this.textures.exists(artTextureKey(f)) ? artTextureKey(f) : null);
    this.touch.defendArt = { button: tex(ac.defend_target_file), ring: tex(ac.defend_ring_file), hit: tex(ac.defend_hit_file) };
    this.createMenu();

    this.createHud();
    this.createSpeedButton();
    this.setSpeed(loadSpeed());
    this.upgradePanel = new UpgradePanel(this, this.sim, L, (n) => this.px(n), this.router, DEPTH.fx + 5, { filter: (r) => !isWorkerRow(r) }); // M10 일개미 강화 = 개미굴 화면
    // M10 개미굴 화면 일개미 강화 — 입력만 (그림 = NestScene · 같은 자리)
    if (this.sim.pileOn) this.nestPanel = new UpgradePanel(this, this.sim, L, (n) => this.px(n), this.router, DEPTH.fx + 5, { filter: isWorkerRow, mode: 'nest', titleKey: 'nest.workers_title', showReset: false, area: nestPanelArea(L), hidden: true });
    // M4 저장 — 화면을 떠날 때 바로
    const flush = () => this.saver.flush(this.time.now);
    window.addEventListener('pagehide', flush);
    // M12 (Q5) 숨김 = 저장 (saved_at) · 다시 보임 = 그동안을 오프라인으로 셈 (숨김 동안 게임 루프는 멈춤 → 두 번 셈 없음)
    document.addEventListener('visibilitychange', () => (document.visibilityState === 'hidden' ? flush() : this.checkOffline()));
    this.createChallengeButton();
    this.createInput();
    this.offlinePopup = new OfflinePopup(this, L, (n) => this.px(n), this.router, DEPTH.fx + 8);
    this.checkOffline(); // M12 켤 때
    createFxPanel(this.fxOn, (t) => {
      this.fxOn = t;
      this.ant.setMotion(t.motion);
      this.touch.visible = t.touch;
    }, () => this.sfx.unlock());
    this.applyArt();
    this.applyEnv();
    this.ant.setMotion(this.fxOn.motion);
    this.touch.visible = this.fxOn.touch;
    const artPanel = createArtPanel(
      ART_DATA,
      this.artSettings,
      () => {
        this.applyArt();
        this.applyEnv();
        artPanel.showPlan(this.artPlan, envStatusText(this.envPlan));
      },
      () => this.sfx.unlock(),
    );
    artPanel.showPlan(this.artPlan, envStatusText(this.envPlan));

    if (this.debug) {
      this.debugText = this.add
        .text(this.px(16), L.battle.top + this.px(12), '', { fontFamily: 'monospace', fontSize: `${Math.round(this.px(26))}px`, color: '#1b1a17', backgroundColor: '#ffffffaa' })
        .setDepth(DEPTH.debug);
    }

    if (this.cheatOn) createCheatPanel(this.sim, () => this.popDebris()); // M7-E ?cheat ([프로토만])

    this.createCamera();
    this.handleEvents(this.sim.drainEvents());
    this.refreshHud();
  }

  /**
   * M9 카메라 (H-95) — 켬 = battle.camera.follow_line이 숫자. 땅 · 하늘 아닌 월드 (건물 · 개미 · 연출)만 위아래로:
   * 하늘 (DEPTH.sky) · 띠 · 메뉴 · HUD · 도전 · 패널 = 고정 (scrollFactor 0) · 띠 위 "먼 땅" · 높이 표시 · 최고 높이 선
   */
  private createCamera(): void {
    this.camOn = typeof this.cfg.battle.camera?.follow_line === 'number';
    if (!this.camOn) return;
    const { L } = this;
    // 먼 땅 = 띠 위 그라데이션 (위 투명 → 아래 흙색 · WebGL) — 카메라가 올라가 땅이 띠 뒤로 숨었을 때 "아래에 땅이 있다"
    const farH = this.px(FAR_GROUND_H);
    this.farGround = this.add.graphics().setDepth(DEPTH.strip - 1).setAlpha(0);
    this.farGround.fillGradientStyle(COLOR.soil, COLOR.soil, COLOR.ground, COLOR.ground, 0, 0, 1, 1).fillRect(0, L.strip.top - farH, L.width, farH);
    this.heightText = this.add
      .text(this.px(36), L.battle.top + this.px(70), '', { fontFamily: FONT, fontSize: `${Math.round(this.px(FX.height.text_px))}px`, color: '#ffffff', fontStyle: '900', stroke: COLOR.damageStroke, strokeThickness: this.px(8), backgroundColor: '#1b1a17aa', padding: { x: this.px(12), y: this.px(4) } })
      .setDepth(DEPTH.hud)
      .setVisible(false);
    this.fixUi();
  }

  /** M9 고정 UI = 하늘 · 띠 이상 (fx 층 · 월드 연출 제외) — 카메라가 움직여도 화면에 붙음 */
  private fixUi(): void {
    if (!this.camOn) return;
    for (const o of this.children.list) {
      const d = (o as unknown as { depth: number }).depth;
      const fixed = d === DEPTH.sky || (d >= DEPTH.strip - 1 && d < DEPTH.fx) || d > DEPTH.fx;
      if (!fixed) continue;
      if (o instanceof Phaser.GameObjects.Container) o.setScrollFactor(0, 0, true);
      else (o as unknown as Phaser.GameObjects.Components.ScrollFactor).setScrollFactor?.(0);
    }
  }

  /**
   * M11 탑 올려다보기 목표 (view만) — 탑이 나오면 꼭대기까지 peek_ms 올라감 → peek_hold_ms 멈춤 → peek_ms 내려옴 (core 목표로) ·
   * 개미가 탑에 닿거나 과녁이 나오거나 탑이 없어지면 바로 끝 (과녁이 화면 밖에 나오지 않게)
   */
  private peekTarget(wallMs: number): number | null {
    if (this.peekMs === null) return null;
    const b = this.sim.building;
    const v = this.buildingView;
    if (!b || !b.isBoss || !v || this.sim.ant.contact || this.sim.targets.length > 0) {
      this.peekMs = null;
      return null;
    }
    this.peekMs += wallMs;
    const T = FX.tower;
    if (this.peekMs >= T.peek_ms * 2 + T.peek_hold_ms) {
      this.peekMs = null;
      return null;
    }
    const top = Math.max(0, b.y + v.drawnH / this.L.battle.height - PEEK_TOP_RATIO);
    const k = this.peekMs < T.peek_ms + T.peek_hold_ms ? 1 : 0; // 내려올 때 = 목표 0 (ease = 카메라 그대로)
    return k > 0 ? top : this.sim.camTarget;
  }

  /** M9 카메라 따라가기 (그림만) — 목표 = core camTarget (배속 ≥ fast_lock_from = 매달림 높이에서만) · ease = 벽시계 */
  private updateCamera(wallMs: number): void {
    if (!this.camOn) return;
    const { sim, L } = this;
    const C = FX.camera;
    let target = sim.camTarget;
    const peek = this.peekTarget(wallMs);
    if (peek !== null) target = peek;
    else if (this.speed >= C.fast_lock_from) {
      if (sim.ant.contact) this.camLock = target;
      else if (sim.ant.phase === 'ground') this.camLock = 0;
      target = this.camLock;
    }
    const tauMs = Math.max(1, (target > this.camCur ? C.follow_ms : C.down_ms) / 3);
    this.camCur += (target - this.camCur) * (1 - Math.exp(-wallMs / tauMs));
    if (Math.abs(target - this.camCur) < 1e-4) this.camCur = target;
    if (peek === null) this.camCur = Math.min(this.camCur, Math.max(0, sim.ant.y)); // 개미 발이 화면 밑 (띠 뒤)으로 숨지 않게 — ×3에서 착지가 카메라보다 빠름
    this.cameras.main.scrollY = -this.camCur * L.battle.height;
    this.farGround?.setAlpha(C.far_alpha * Math.min(1, this.camCur / 0.2));
    const head = sim.ant.y + this.cfg.battle.ant.height_ratio;
    this.heightText?.setVisible(this.camCur > 0.02 && peek === null).setText(t('hud.height', { m: Math.round(head * FX.height.meters_per_unit) }));
    // 최고 높이 선 (월드 y · 화면 위 기록만 — 1 이하는 늘 보이는 화면이라 선 없음)
    if (sim.recordOn && sim.bestHeight > 1 && sim.bestHeight !== this.recordDrawn) {
      this.recordDrawn = sim.bestHeight;
      const y = battleToScreenY(L, sim.bestHeight);
      this.recordLine?.destroy();
      this.recordLabel?.destroy();
      const g = this.add.graphics().setDepth(DEPTH.building - 1);
      g.lineStyle(this.px(5), 0xffe08a, FX.record.line_alpha);
      for (let x = 0; x < L.width; x += this.px(40)) g.lineBetween(x, y, x + this.px(22), y);
      this.recordLine = g;
      this.recordLabel = this.add
        .text(L.width - this.px(20), y - this.px(8), t('hud.record', { m: Math.round(sim.bestHeight * FX.height.meters_per_unit) }), { fontFamily: FONT, fontSize: `${Math.round(this.px(34))}px`, color: '#ffe08a', fontStyle: '900', stroke: COLOR.damageStroke, strokeThickness: this.px(7) })
        .setOrigin(1, 1)
        .setDepth(DEPTH.building - 1)
        .setAlpha(FX.record.line_alpha);
    }
  }

  update(_time: number, wallMs: number): void {
    // H-76 처음 켤 때 토스트 = 큰 끊김 (0.25초 넘는 프레임) 없이 프레임 10개 뒤 (모양 상수 — 느린 기기도 뜨게)
    if (this.speedToastWait !== null) {
      this.speedToastWait = wallMs < 250 ? this.speedToastWait + 1 : 0;
      if (this.speedToastWait >= 10) {
        this.speedToastWait = null;
        this.showSpeedToast();
      }
    }
    // M12 오프라인 팝업 — 열려 있는 동안 전투를 멈춤 (그림만 · 값은 이미 들어감)
    if (this.offlineQueue.length > 0 && !this.offlinePopup.isOpen && this.router.mode === 'battle' && !this.upgradePanel.isOpen) this.openOfflinePopup();
    if (this.offlinePopup.isOpen) {
      this.strip.syncPile(Math.max(0, this.sim.pile - Math.round(this.pileHold)), this.sim.workers, { ...FX.pile, load_px: FX.worker.load_px }, this.scaleK, 0);
      this.refreshHud();
      return;
    }
    // M3-E 배속: 게임 시간만 빨라짐 — core는 고정 스텝 그대로 dt만 더 받음 · 연출(잔해 · 일개미 · 모션 · 히트스톱)도 같은 배속
    const deltaMs = wallMs * this.speed;
    const dt = deltaMs / 1000;
    const t0 = this.sim.time;
    // M2 A 히트스톱: 멈춘 동안 core에 시간을 넘기지 않음 (core 시계 통째로 정지 — 결과 그대로)
    this.sim.update(this.hitstop.consume(deltaMs) / 1000);
    if (wallMs > 0 && !this.hitstop.stopped) this.realSpeed += ((this.sim.time - t0) / (wallMs / 1000) - this.realSpeed) * 0.1;
    this.handleEvents(this.sim.drainEvents());
    // M3-C 모션 — core 상태를 읽어 자세만 그림 (히트스톱 중엔 공격 모션도 멈춤 · 땅에 닿으면 먼지 고리)
    if (this.ant.updateMotion(deltaMs, this.sim.ant, this.sim.building?.state === 'falling', this.hitstop.stopped, this.hangGap(), this.sim.ant.y / this.cfg.battle.ant.height_ratio)) {
      this.dustRing();
      this.fxCount += 1;
    }
    if (this.comboText?.visible && this.time.now >= this.comboHideAt) this.comboText.setVisible(false);
    this.syncViews();
    this.updateCamera(wallMs); // M9
    this.updateTouch();
    this.updateDebris(dt);
    this.strip.update(dt);
    this.strip.syncPile(Math.max(0, this.sim.pile - Math.round(this.pileHold)), this.sim.workers, { ...FX.pile, load_px: FX.worker.load_px }, this.scaleK, dt); // M10
    for (const c of this.clouds) {
      c.x += dt * 18 * (c.scaleX > 1 ? 1.4 : 1);
      if (c.x - c.width > this.L.width) c.x = -c.width;
    }
    this.refreshHud();
    if (this.debugText) this.debugText.setText(this.debugLines());
    this.saver.tick(this.time.now);
    this.upgradePanel.refresh();
    this.markForSmoke();
  }


  // ── 그리기 ───────────────────────────────────────────────

  private drawSky(): void {
    const { L } = this;
    const g = this.add.graphics().setDepth(DEPTH.sky);
    const steps = 28;
    const top = Phaser.Display.Color.ValueToColor(COLOR.skyTop);
    const bottom = Phaser.Display.Color.ValueToColor(COLOR.skyBottom);
    for (let i = 0; i < steps; i++) {
      const c = Phaser.Display.Color.Interpolate.ColorWithColor(top, bottom, steps - 1, i);
      g.fillStyle(Phaser.Display.Color.GetColor(c.r, c.g, c.b), 1);
      const y0 = L.hud.top + (L.battle.bottom - L.hud.top) * (i / steps);
      g.fillRect(0, y0, L.width, (L.battle.bottom - L.hud.top) / steps + 1);
    }
    for (let i = 0; i < 4; i++) {
      const w = L.width * (0.22 + 0.08 * (i % 2));
      const c = this.add
        .ellipse(((i * 337) % 1000) / 1000 * L.width, L.battle.top + L.battle.height * (0.12 + 0.13 * i), w, w * 0.32, COLOR.cloud, 0.75)
        .setDepth(DEPTH.sky);
      if (i % 2) c.setScale(1.2);
      this.clouds.push(c);
    }
  }

  private drawGround(): void {
    const { L } = this;
    const g = this.add.graphics().setDepth(DEPTH.ground);
    this.groundGfx = g;
    g.fillStyle(COLOR.groundLine, 1);
    g.fillRect(0, L.groundY - this.px(5), L.width, this.px(10));
  }

  private createMenu(): void {
    const { L, cfg } = this;
    const h = L.strip.height * cfg.layout.strip_menu_height_ratio;
    const y = L.strip.top + (L.strip.height - h) / 2;
    const w = L.width * 0.17;
    const gap = L.width * 0.02;
    const x0 = L.width * 0.03;
    MENU.forEach(({ key, nest }, i) => {
      const label = t(key);
      const x = x0 + i * (w + gap);
      const g = this.add.graphics().setDepth(DEPTH.menu);
      g.fillStyle(COLOR.menuBg, 0.45);
      g.fillRoundedRect(x, y, w, h, this.px(24));
      g.lineStyle(this.px(4), 0xffffff, 0.25);
      g.strokeRoundedRect(x, y, w, h, this.px(24));
      this.add
        .text(x + w / 2, y + h / 2, label, { fontFamily: FONT, fontSize: `${Math.round(h * 0.34)}px`, color: COLOR.menuText, fontStyle: '900' })
        .setOrigin(0.5)
        .setDepth(DEPTH.menu);
      this.menuGfx.set(label, g);
      if (nest && this.sim.pileOn) {
        // M10 [굴] 점 — 일개미 강화를 살 수 있거나 더미가 쌓였을 때 (refreshHud)
        this.nestDot = this.add.circle(x + w - this.px(FX.nest.dot_px), y + this.px(FX.nest.dot_px), this.px(FX.nest.dot_px) / 2, Phaser.Display.Color.HexStringToColor(COLOR.hurt).color).setStrokeStyle(this.px(3), 0xffffff).setDepth(DEPTH.menu + 1).setVisible(false);
      }
      const action = nest ? ({ type: 'openNest', via: 'button' } as const) : ({ type: 'menu', id: key } as const);
      this.router.addButton({ id: `menu:${label}`, rect: { x, y, w, h }, mode: 'battle', action, priority: 10 });
    });
  }

  private createHud(): void {
    const { L } = this;
    const h = L.hud.height;
    this.add.rectangle(0, 0, L.width, h, COLOR.hudBg).setOrigin(0).setDepth(DEPTH.hud);
    this.hudStage = this.add
      .text(this.px(36), h * 0.34, '', { fontFamily: FONT, fontSize: `${Math.round(h * 0.36)}px`, color: COLOR.hudText, fontStyle: '900' })
      .setOrigin(0, 0.5)
      .setDepth(DEPTH.hud);
    this.hudPips = this.add.graphics().setDepth(DEPTH.hud);

    const barW = L.width * 0.36;
    const barH = h * 0.26;
    const barX = L.width - this.px(36) - barW;
    const barY = h * 0.34;
    this.add.rectangle(barX, barY, barW, barH, COLOR.hpBack).setOrigin(0, 0.5).setDepth(DEPTH.hud);
    this.hudHpFill = this.add.rectangle(barX, barY, barW, barH, COLOR.hpFill).setOrigin(0, 0.5).setDepth(DEPTH.hud);
    this.hudHpText = this.add
      .text(barX + barW / 2, barY, '', { fontFamily: FONT, fontSize: `${Math.round(barH * 0.8)}px`, color: '#ffffff', fontStyle: '900', stroke: '#22201c', strokeThickness: this.px(6) })
      .setOrigin(0.5)
      .setDepth(DEPTH.hud);
    this.add
      .text(barX - this.px(14), barY, t('hud.hp'), { fontFamily: FONT, fontSize: `${Math.round(barH * 0.8)}px`, color: COLOR.hudText, fontStyle: '900' })
      .setOrigin(1, 0.5)
      .setDepth(DEPTH.hud);
    this.hudAuto = this.add
      .text(L.width - this.px(36), h * 0.78, '', { fontFamily: FONT, fontSize: `${Math.round(h * 0.2)}px`, color: COLOR.autoOn, fontStyle: '900' })
      .setOrigin(1, 0.5)
      .setDepth(DEPTH.hud);
    // M4 HUD 잔해 — 왼쪽 둘째 줄 (진행 점 오른쪽 · 5개 자리 뒤)
    const pr = h * 0.07;
    this.hudDebris = this.add
      .text(this.px(36) + pr * 15 + this.px(10), h * 0.78, '', { fontFamily: FONT, fontSize: `${Math.round(h * 0.22)}px`, color: COLOR.popup, fontStyle: '900' })
      .setOrigin(0, 0.5)
      .setDepth(DEPTH.hud);
  }

  private createChallengeButton(): void {
    const { L, cfg } = this;
    const w = L.width * 0.34;
    const h = L.battle.height * 0.075;
    const cx = L.width - this.px(36) - w / 2;
    const cy = L.battle.top + L.battle.height * cfg.layout.challenge_button_y_ratio + h / 2;
    const glow = this.add.graphics();
    glow.fillStyle(COLOR.challenge, 0.35);
    glow.fillRoundedRect(-w / 2 - this.px(16), -h / 2 - this.px(16), w + this.px(32), h + this.px(32), this.px(40));
    const g = this.add.graphics();
    g.fillStyle(COLOR.challenge, 1);
    g.fillRoundedRect(-w / 2, -h / 2, w, h, this.px(32));
    g.lineStyle(this.px(6), 0xffffff, 0.9);
    g.strokeRoundedRect(-w / 2, -h / 2, w, h, this.px(32));
    const label = this.add
      .text(0, -h * 0.12, t('challenge.title'), { fontFamily: FONT, fontSize: `${Math.round(h * 0.42)}px`, color: COLOR.challengeText, fontStyle: '900', stroke: '#a2440f', strokeThickness: this.px(8) })
      .setOrigin(0.5);
    this.challengeSub = this.add
      .text(0, h * 0.3, '', { fontFamily: FONT, fontSize: `${Math.round(h * 0.2)}px`, color: '#fff3e0', fontStyle: '900' })
      .setOrigin(0.5);
    this.challengeBtn = this.add.container(cx, cy, [glow, g, label, this.challengeSub]).setDepth(DEPTH.challenge).setVisible(false);
    // 강조 연출: 숨쉬기 + 빛 번짐
    this.tweens.add({ targets: this.challengeBtn, scale: { from: 1, to: 1.08 }, yoyo: true, repeat: -1, duration: 520, ease: 'Sine.easeInOut' });
    this.tweens.add({ targets: glow, alpha: { from: 0.2, to: 1 }, yoyo: true, repeat: -1, duration: 520, ease: 'Sine.easeInOut' });

    this.router.addButton({
      id: 'challenge',
      rect: { x: cx - w / 2 - this.px(16), y: cy - h / 2 - this.px(16), w: w + this.px(32), h: h + this.px(32) },
      mode: 'battle',
      action: { type: 'challenge' },
      enabled: () => this.sim.challengeAvailable,
      priority: 20,
    });
  }

  /** 입력은 전부 InputRouter가 판정 → 여기서는 action만 처리 */
  private createInput(): void {
    this.router.addButton({ id: 'nestBack', rect: nestBackButtonRect(this.L), mode: 'nest', action: { type: 'closeNest', via: 'button' } });
    const sample = (p: Phaser.Input.Pointer, up: boolean) => ({ id: p.id, x: p.x, y: p.y, t: up ? p.upTime : p.downTime });
    this.input.on('pointerdown', (p: Phaser.Input.Pointer) => {
      this.sfx.unlock(); // 첫 탭에서 소리 켬 (H-10 ⑥-5)
      this.dispatch(this.router.down(sample(p, false)));
      this.refreshPressed();
    });
    this.input.on('pointerup', (p: Phaser.Input.Pointer) => {
      this.dispatch(this.router.up(sample(p, true)));
      this.refreshPressed();
    });
  }

  private dispatch(actions: InputAction[]): void {
    for (const a of actions) {
      switch (a.type) {
        case 'battleTap':
          this.sim.tapBattle(a.x, a.y + this.camCur, a.y); // M9 월드 y (과녁) · 화면 y (링 구역) — 카메라 끔 = 같음
          break;
        case 'challenge':
          this.sim.challenge();
          break;
        case 'menu':
          if (a.id === 'menu.upgrade') this.openUpgrade();
          else this.showToast(t('toast.menu_wip', { label: t(a.id) }));
          break;
        case 'buyUpgrade': {
          const r = this.sim.buyUpgrade(a.id);
          this.upgradePanel.feedback(a.id, r);
          if (this.router.mode === 'nest') (this.scene.get('nest') as NestScene).panel?.feedback(a.id, r); // M10 개미굴 일개미 강화
          if (r === 'short') this.showToast(t('upgrade.short'), COLOR.hurt);
          break;
        }
        case 'closeUpgrade':
          this.upgradePanel.close();
          this.router.setMode('battle');
          break;
        case 'claimOffline': // M12 [받기] = 연출만 (값은 이미 들어감 — Q4)
          this.offlinePopup.claim();
          break;
        case 'resetSave':
          if (this.upgradePanel.armReset()) {
            SaveWriter.reset();
            location.reload(); // 테스트 빌드 [기록 지우기] — 두 번째 누름에서 (H-17 질문 7)
          }
          break;
        case 'openNest':
          this.router.setMode('nest');
          this.nestPanel?.open();
          this.scene.launch('nest', { config: this.cfg, sim: this.sim, px: (n: number) => this.px(n) });
          break;
        case 'cycleSpeed':
          this.setSpeed(nextSpeed(this.speed));
          break;
        case 'closeNest': {
          this.router.setMode('battle');
          this.nestPanel?.close();
          const nest = this.scene.get('nest') as NestScene;
          nest.close();
          break;
        }
      }
    }
    this.handleEvents(this.sim.drainEvents());
  }

  private refreshPressed(): void {
    const pressed = new Set(this.router.pressedButtonIds());
    for (const [label, g] of this.menuGfx) g.setAlpha(pressed.has(`menu:${label}`) ? 0.6 : 1);
  }

  // ── 이벤트 → 연출 ────────────────────────────────────────

  private handleEvents(events: BattleEvent[]): void {
    for (const e of events) {
      switch (e.type) {
        case 'deposit': // M4 실제 재화 도착 — 굴 입구 "+N" · HUD 잔해 튐 · M7-E 운반 개미마다 (I-30)
          this.strip.popup(e.amount);
          this.popDebris();
          if (e.index === e.count - 1) this.saver.request(this.time.now); // 저장 = 마지막 개미 (I-30)
          break;
        case 'defend':
          this.defendFx(e);
          break;
        case 'upgrade':
          this.saver.request(this.time.now);
          break;
        case 'stageStart':
          this.saver.request(this.time.now);
          this.removeBuildingView(false);
          this.clearStackViews();
          if (e.reason === 'retreat') this.showToast(t('toast.retreat', { n: e.stage }), COLOR.hurt);
          else if (e.reason === 'restart') this.showToast(t('toast.restart'));
          else if (e.reason === 'challenge') this.showToast(t('toast.challenge', { n: e.stage }));
          else if (e.reason === 'advance') this.showToast(t('toast.advance', { n: e.stage }));
          break;
        case 'stageClear':
          if (e.wasChallenge) this.showToast(t('toast.breakthrough'), COLOR.autoOn);
          break;
        case 'spawn': {
          if (e.buildingId !== this.sim.building?.id) {
            this.addStackView(e.buildingId, e.floorHp); // M8-W 줄 위 건물
            break;
          }
          this.removeBuildingView(false);
          const b = this.sim.building!;
          const bw = this.cfg.battle.building.width_ratio * this.L.width;
          const bh = this.cfg.battle.building.height_ratio * this.L.battle.height;
          this.buildingView = new BuildingView(this, this.L.width / 2, battleToScreenY(this.L, b.y), bw, bh, b.id, b.maxHp, this.buildingArt(b.buildingId, b.isBoss), e.floorHp, b.isBoss ? FX.tower.height_mult : 1);
          this.buildingView.pxScale = this.scaleK;
          if (e.tower && this.camOn && this.speed < FX.camera.fast_lock_from) this.peekMs = 0; // M11 올려다보기 (×2 이상 안 함)
          this.buildingView.root.setDepth(DEPTH.building);
          this.buildingViewId = b.id;
          this.buildingViewRow = b.buildingId;
          break;
        }
        case 'timingChance':
          this.touch.timingStart();
          if ((this.cfg.battle.strong_timing?.style ?? 'circle') === 'ring' && this.touch.visible) {
            this.antFlash(); // I-24 기회 = 개미 반짝
            this.ringAlertOn(); // H-61 "!" · 아래 절반 밝힘
          }
          break;
        case 'timingResult': {
          this.ringAlertOff();
          const f = this.footAt();
          this.touch.timingResult(e.ok, f.x, f.y);
          if (!this.touch.visible) break;
          const ring = (this.cfg.battle.strong_timing?.style ?? 'circle') === 'ring';
          const ty = f.y - this.cfg.battle.ant.height_ratio * this.L.battle.height * 1.6;
          if (!ring) {
            if (e.ok) this.floatText(f.x, ty, t('fx.timing_ok'), '#ffe08a', this.px(FX.perfect.text_px * 0.7), 900, 600);
          } else if (e.grade === 'perfect') {
            this.floatText(f.x, ty, t('fx.timing_perfect'), '#ffe08a', this.px(FX.perfect.text_px), 900, 700, 1.4); // I-24 PERFECT = 큰 글자 + 흔들림
            this.shake(FX.finisher.camera_ms, FX.finisher.camera_intensity);
          } else if (e.grade === 'good') this.floatText(f.x, ty, t('fx.timing_good'), '#ffffff', this.px(FX.perfect.text_px * 0.75), 900, 600);
          else this.floatText(f.x, ty, t('fx.timing_early'), '#ffc9b8', this.px(FX.perfect.text_px * 0.7), 900, 700); // 헛발 = 옅은 빨강 + 진한 테두리 (밝은 하늘 위 대비 — L-05)
          break;
        }
        case 'targetsSpawn':
          this.touch.spawn(e.targets, this.sim.defendOn ? { step: this.sim.chainStep, lifeS: e.lifeS } : null);
          if (this.sim.defendOn && this.touch.visible) this.defendHint();
          break;
        case 'targetHit':
          this.touch.hit(e.id);
          break;
        case 'targetMiss':
          break;
        case 'targetsEnd':
          if (e.reason !== 'perfect' && this.touch.defendShown) this.defendMiss(); // M7-E 놓침 = 받칠 과녁을 못 누르고 끝 (시간 · 빗나감 · 매달림 끝 — 파괴면 건물 없어서 안 그림 · 벌 없음)
          if (e.reason !== 'perfect') this.touch.clearTargets(true);
          break;
        case 'perfect':
          if (this.touch.visible) this.plateText(battleToScreenY(this.L, (this.sim.building?.y ?? 0.5)) - this.px(220), t('fx.perfect'), FX.perfect.text_px);
          break;
        case 'jump':
          this.touch.timingClear();
          this.ringAlertOff();
          this.ant.jump(e.kind !== 'auto'); // I-24 perfect = 강점프 모션 (높이만 core가 더 줌)
          if (e.kind !== 'auto') this.dustRing();
          break;
        case 'strike': {
          const on = this.fxOn;
          const final = e.hpLeft <= 0; // 마지막 일격
          // M3-D: 마지막 일격 > 4연타 마무리 (core combo) > 일반 — A' 끔이면 마무리 없음
          const base: StrikeKind = strikeKind(e.combo, e.hpLeft, on.finisher);
          const kind: StrikeKind = e.source === 'bonus' && base === 'hit' ? 'finisher' : base; // M7 PERFECT 보너스 = 마무리 크기
          const fin = kind === 'finisher';
          const interval = this.sim.stats.strikeIntervalS; // M4: 공격속도 강화 반영 (core 값)
          // E 펀치 과장 (끔 = M1 팔 찌르기) · 마무리 팔은 더 길게 (A')
          const stretch = (on.punch ? FX.punch.stretch : FX.arm.stretch) * (fin ? FX.finisher.stretch_mult : 1);
          this.fxCount += this.ant.strike(e.arm, stretch, FX.punch.ms, on.punch ? FX.punch.fist_scale : null, interval);
          if (on.punch || fin) this.fxCount += 1;
          const b = this.sim.building;
          if (this.buildingView && b) {
            this.buildingView.setCrackSteps(FX.crack.steps);
            this.buildingView.shake(this.px(FX.building_shake.px), FX.building_shake.ms);
            if (this.buildingView.layered) this.buildingView.setFloorHp(e.floorHpLeft, b.floorMax[b.floors - b.floorHp.length] ?? b.maxHp); // M8 지금 층
            else this.buildingView.setHp(e.hpLeft, b.maxHp);
            if (on.flash) this.fxCount += 1 + Number(this.buildingView.flash(FX.flash.alpha, FX.flash.ms)); // B
          }
          const y = this.ant.root.y - this.cfg.battle.ant.height_ratio * this.L.battle.height;
          this.floatText(this.L.width / 2 + this.px(Phaser.Math.Between(-120, 120)), y, `${e.damage}`, COLOR.damage, this.px(FX.damage.text_px), 900, FX.damage.ms, FX.damage.pop_scale);
          const light = lightFx(this.speed) && kind === 'hit'; // M3-E ×2 이상: 일반 타격 멈춤 · 흔들림 끔 (H-28 ②)
          if ((on.hitstop && !light) || fin) { this.hitstop.add(hitstopMs(kind, interval), FX.hitstop.max_ms); this.fxCount += 1; } // A · A' (일반 = 간격 × hit_ratio_max 이하)
          if (fin) { this.shake(FX.finisher.camera_ms, FX.finisher.camera_intensity); this.fxCount += 1; } // A' 큰 흔들림
          else if (on.shake && !final && !light) { this.shake(FX.camera.hit_ms, FX.camera.hit_intensity); this.fxCount += 1; } // C (마지막 일격은 destroy에서 크게)
          if (on.impact) this.impact(kind, e.arm, stretch); // B' 충격 별 · 건물 밀림 · 큰 조각
          if (final && this.buildingView) this.finalRing(Phaser.Math.Clamp(this.ant.strikeX(e.arm, stretch), this.buildingView.root.x - this.buildingView.w / 2, this.buildingView.root.x + this.buildingView.w / 2), this.buildingView.bottomY); // M6 링
          if (on.combo) this.showCombo(e.combo); // D
          if (on.hitDebris) this.burstHitDebris(y); // F
          if (on.sfx && this.sfx.created) { if (final) this.sfx.final(); else if (fin) this.sfx.finisher(); else if (hitSoundTurn(e.combo, this.speed)) this.sfx.hit(e.combo); this.fxCount += 1; } // G · A' 마무리 "쾅"
          break;
        }
        case 'record': {
          // M9 신기록 (H-95) — 그 순간 개미 머리 위 화면 자리에 고정 (카메라가 내려와도 HUD로 밀려 올라가지 않게) · 보너스 "+N"
          const head = battleToScreenY(this.L, e.height) + this.camCur * this.L.battle.height;
          const y = Math.max(this.L.battle.top + this.px(RECORD_TOP_GAP), head - this.px(120));
          if (hasText('fx.record')) this.plateText(y, t('fx.record'), FX.record.text_px, FX.record.ms, true);
          if (e.bonus > 0 && hasText('fx.record_bonus')) {
            const b = this.floatText(this.L.width / 2, y + this.px(130), t('fx.record_bonus', { n: e.bonus }), COLOR.popup, this.px(60), 900, FX.record.ms);
            if (this.camOn) b.setScrollFactor(0);
          }
          break;
        }
        case 'waveStart':
          if (hasText('fx.wave_warn')) this.plateText(this.L.battle.top + this.L.battle.height * 0.18, t('fx.wave_warn'), FX.wave.warn_px, FX.wave.warn_ms, true); // M8-W "우르르!"
          this.shake(FX.camera.hit_ms, FX.camera.hit_intensity);
          break;
        case 'offline': // M12 — 팝업은 전투 화면일 때 (강화 · 개미굴이 열려 있으면 닫은 뒤)
          this.offlineQueue.push(e);
          break;
        case 'towerWarn':
          // M11 "탑이 온다!" (화면 고정 · 받침) + 흔들림 (H-98) · 줄 위 건물 = core가 비움
          this.clearStackViews();
          if (hasText('fx.tower_warn')) this.plateText(this.L.battle.top + this.L.battle.height * 0.22, t('fx.tower_warn'), FX.tower.warn_px, FX.tower.warn_ms, true);
          this.cameras.main.shake(FX.camera.final_ms / this.speed, FX.camera.final_intensity, true); // 마지막 건물 파괴 흔들림을 덮어씀
          break;
        case 'waveEnd':
          for (const id of e.vanished) this.vanishStackView(id); // M8-W 착지로 웨이브 끝 — 위 건물 흩어지며 사라짐
          break;
        case 'floorBreak':
          this.floorBreakFx(e.floor);
          break;
        case 'destroy':
          if (this.buildingView) this.destroyDust(this.buildingView.root.x, this.buildingView.bottomY); // M6 먼지
          this.burstDebris(e.debrisReward);
          this.removeBuildingView(false);
          if (this.fxOn.shake) { this.shake(FX.camera.final_ms, FX.camera.final_intensity); this.fxCount += 1; } // C 크게
          else this.shake(FX.camera.destroy_ms, FX.camera.destroy_intensity); // M1
          if (e.tower) this.towerBreakFx(e.debrisReward);
          else if (e.chain >= 2 && hasText('fx.wave_chain')) {
            const W = FX.wave; // M8-W 연쇄 "와르르 ×N" (H-88 · 연쇄마다 커짐)
            this.plateText(battleToScreenY(this.L, e.y) - this.px(140), t('fx.wave_chain', { n: e.chain }), W.chain_px * (1 + W.chain_grow * (e.chain - 2)), W.chain_ms);
          } else this.crumbleText(battleToScreenY(this.L, e.y) - this.px(140));
          if (this.fxOn.sfx && this.sfx.created) { this.sfx.crumble(); this.fxCount += 1; } // G
          this.comboText?.setVisible(false);
          break;
        case 'land':
          this.comboText?.setVisible(false);
          this.ant.hit(ART_DATA.config.hit_face_ms);
          this.shake(260, 0.014);
          this.floatText(this.L.width / 2, this.L.groundY - this.cfg.battle.ant.height_ratio * this.L.battle.height * 2.2, `-${e.damage}`, COLOR.hurt, this.px(72), 900);
          break;
        case 'antDown':
          this.ant.setDown(true);
          this.wasDown = true;
          break;
        case 'autoAdvance':
        case 'tapIgnored':
          break;
      }
    }
  }

  private syncViews(): void {
    const { L, sim } = this;
    this.ant.setY(battleToScreenY(L, sim.ant.y));
    if (this.wasDown && sim.ant.phase !== 'down') {
      this.ant.setDown(false);
      this.wasDown = false;
    }
    const b = sim.building;
    if (this.buildingView) {
      if (!b || b.id !== this.buildingViewId) this.removeBuildingView(true);
      else this.buildingView.setY(battleToScreenY(L, b.y));
    }
    // M8-W 맨 아래가 바뀜 (깨짐 · 줄 이어짐) → 줄 위 그림을 그대로 맨 아래로 (HP 바 보임)
    if (!this.buildingView && b) {
      const i = this.stackViews.findIndex((s) => s.id === b.id);
      if (i >= 0) {
        const v = this.stackViews.splice(i, 1)[0]!.view;
        v.setHpVisible(true);
        this.buildingView = v;
        this.buildingViewId = b.id;
        this.buildingViewRow = b.buildingId;
        v.setY(battleToScreenY(L, b.y));
        this.syncBuildingHp(b);
      }
    }
    // 줄 위 건물 자리 = core y 그대로 · 화면 위 (y > 1)에 남은 수 = "▲ +N"
    let above = 0;
    for (const s of this.stackViews) {
      const u = sim.stack.find((x) => x.id === s.id);
      if (!u) continue;
      s.view.setY(battleToScreenY(L, u.y));
      if (u.y > 1 + this.camCur) above += 1; // M9 카메라 위쪽 밖
    }
    if (above > 0 && hasText('fx.wave_more')) {
      if (!this.waveMore) {
        this.waveMore = this.add
          .text(L.width / 2, L.battle.top + this.px(18), '', { fontFamily: FONT, fontSize: `${Math.round(this.px(FX.wave.more_px))}px`, fontStyle: '900', color: '#ffe08a', stroke: COLOR.damageStroke, strokeThickness: this.px(10), backgroundColor: '#1b1a17aa', padding: { x: this.px(14), y: this.px(4) } })
          .setOrigin(0.5, 0)
          .setDepth(DEPTH.fx - 1)
          .setScrollFactor(0); // M9 화면에 붙음
      }
      this.waveMore.setText(t('fx.wave_more', { n: above })).setVisible(true);
    } else this.waveMore?.setVisible(false);
  }

  /** M8-W 줄 위 건물 그림 (HP 바 숨김 · 층 칸만) */
  private addStackView(id: number, floorHp: number[]): void {
    const u = this.sim.stack.find((x) => x.id === id);
    if (!u) return;
    const bw = this.cfg.battle.building.width_ratio * this.L.width;
    const bh = this.cfg.battle.building.height_ratio * this.L.battle.height;
    const v = new BuildingView(this, this.L.width / 2, battleToScreenY(this.L, u.y), bw, bh, u.id, u.maxHp, this.buildingArt(u.buildingId), floorHp);
    v.pxScale = this.scaleK;
    v.root.setDepth(DEPTH.building);
    v.setCrackSteps(FX.crack.steps);
    v.setHpVisible(false);
    this.stackViews.push({ id, view: v });
  }

  /** M8-W 착지로 웨이브 끝 — 좌우로 흩어지며 흐려짐 (잔해 없음) */
  private vanishStackView(id: number): void {
    const i = this.stackViews.findIndex((s) => s.id === id);
    if (i < 0) return;
    const v = this.stackViews.splice(i, 1)[0]!.view;
    const dir = i % 2 === 0 ? -1 : 1;
    this.tweens.add({ targets: v.root, x: v.root.x + dir * this.px(260), alpha: 0, angle: dir * 12, duration: FX.wave.vanish_ms, ease: 'Quad.easeIn', onComplete: () => v.destroy() });
    this.fxCount += 1;
  }

  private clearStackViews(): void {
    for (const s of this.stackViews) s.view.destroy();
    this.stackViews = [];
    this.waveMore?.setVisible(false);
  }

  private removeBuildingView(fade: boolean): void {
    const v = this.buildingView;
    if (!v) return;
    this.buildingView = null;
    this.buildingViewId = -1;
    if (!fade) {
      v.destroy();
      return;
    }
    this.tweens.add({ targets: v.root, alpha: 0, scaleY: 0.6, duration: 220, onComplete: () => v.destroy() });
  }

  /** 잔해 조각마다 운반 팝업 숫자를 나눠 준다 (합계 = 건물 debris_reward, 연출용) */
  private burstDebris(reward: number): void {
    const v = this.buildingView;
    if (!v) return;
    // M7-E (I-30 · H-69) 운반 개미가 여럿이면 조각 수 = core 운반 개미 수 (view가 안 셈 · "+N"은 deposit 때) · 1이면 지금 그대로
    const ants = Math.max(1, Math.floor(this.cfg.economy.carry_ants ?? 1));
    const n = ants > 1 ? ants : this.cfg.strip.debris_pieces;
    const each = n > 0 ? Math.floor(reward / n) : 0;
    const bw = this.cfg.battle.building.width_ratio * this.L.width;
    const bh = this.cfg.battle.building.height_ratio * this.L.battle.height;
    const art = this.debrisArt();
    for (let i = 0; i < n; i++) {
      const size = this.px(Phaser.Math.Between(40, 80));
      const x = v.root.x + Phaser.Math.FloatBetween(-0.45, 0.45) * bw;
      const y = v.root.y - Phaser.Math.FloatBetween(0.1, 0.9) * bh;
      // M6: 파편 그림 (건물별 → 공용) — 수 · 움직임 · 줍기는 그대로 (H-42 Q5)
      const obj = art ? this.debrisImage(art, x, y, size).setDepth(DEPTH.building) : this.add.rectangle(x, y, size, size * 0.8, v.color).setStrokeStyle(this.px(5), COLOR.buildingDark).setDepth(DEPTH.building);
      this.debris.push({ obj, vx: this.px(Phaser.Math.FloatBetween(-520, 520)), vy: this.px(Phaser.Math.FloatBetween(-900, -300)), spin: Phaser.Math.FloatBetween(-8, 8), restTimer: null, amount: each + (i === 0 ? reward - each * n : 0) });
    }
  }

  private updateDebris(dt: number): void {
    const groundY = this.L.groundY;
    const gravity = this.px(2600); // 연출 전용 (1080폭 기준 px/s²)
    for (let i = this.debris.length - 1; i >= 0; i--) {
      const d = this.debris[i]!;
      if (d.restTimer === null) {
        d.vy += gravity * dt;
        d.obj.x = Phaser.Math.Clamp(d.obj.x + d.vx * dt, this.px(40), this.L.width - this.px(40));
        d.obj.y += d.vy * dt;
        d.obj.rotation += d.spin * dt;
        const floor = groundY - d.obj.displayHeight / 2;
        if (d.obj.y >= floor) {
          d.obj.y = floor;
          d.restTimer = this.cfg.strip.debris_pickup_s; // 지면에 닿음 → 잠깐 뒤 일개미가 집어감
        }
      } else {
        d.restTimer -= dt;
        if (d.restTimer <= 0) {
          const obj = d.obj;
          this.debris.splice(i, 1);
          if (this.sim.pileOn) {
            // M10 더미 켬 = 조각이 굴 앞 더미로 굴러감 (core는 파괴 때 이미 더미에 넣음 — 그림만)
            this.tweens.add({ targets: obj, x: this.strip.pileX, y: this.strip.laneTop, scale: 0.4, alpha: 0, duration: 320, ease: 'Quad.easeIn', onComplete: () => obj.destroy() });
          } else {
            this.tweens.add({ targets: obj, y: groundY + this.px(30), scale: 0.3, alpha: 0, duration: 160, onComplete: () => obj.destroy() });
            this.strip.spawnCarrier(obj.x, 0); // M4: "+N"은 core deposit 때 한 번에 (재화가 실제로 들어오는 때)
          }
        }
      }
    }
  }

  /** CA-002: (떨어지는 건물 밑면 − 개미 발) ÷ 개미 키 — 건물이 없거나 착지했으면 Infinity */
  private hangGap(): number {
    const b = this.sim.building;
    return b && b.state === 'falling' ? (b.y - this.sim.ant.y) / this.cfg.battle.ant.height_ratio : Infinity;
  }

  /** M4 재화 도착 — HUD 숫자가 톡 튐 (dev.md §5 0.2초) */
  /** M12 돌아옴 (켤 때 · 다시 보일 때) — 시계는 여기서만 읽고 core는 비운 초만 받음 · 넣자마자 저장 (Q4) */
  private checkOffline(): void {
    if (!this.saver.enabled) return; // ?stage 검수 = 저장 안 씀 → 오프라인도 없음
    const c = offlineCheck(this.cfg, Date.now(), this.saver.savedAt);
    if (c.kind === 'noRecord' || c.kind === 'clockBack') {
      this.saver.flush(this.time.now); // 옛 세이브 · 시계 뒤로 = 0 + saved_at = 지금
      return;
    }
    if (c.kind !== 'reward') return;
    const before = this.sim.pile;
    const r = this.sim.applyOffline(c.awayS);
    this.hudHold += r.deposit;
    this.pileHold += Math.max(0, this.sim.pile - before);
    this.saver.flush(this.time.now);
  }

  private openOfflinePopup(): void {
    const q = this.offlineQueue.splice(0);
    const sum = (k: 'deposit' | 'pileAdd') => q.reduce((t, e) => t + e[k], 0);
    this.router.setMode('offline');
    this.offlinePopup.open({ awayS: q.reduce((t, e) => t + e.awayS, 0), capped: q.some((e) => e.capped), maxHours: this.cfg.economy.offline?.max_hours ?? 0, deposit: sum('deposit'), pileAdd: sum('pileAdd') }, () => {
      this.router.setMode('battle');
      const O = FX.offline;
      this.tweens.addCounter({ from: this.hudHold, to: 0, duration: O.count_ms, ease: 'Quad.easeOut', onUpdate: (tw) => (this.hudHold = tw.getValue() ?? 0), onComplete: () => this.popDebris() });
      if (this.pileHold > 0) {
        this.tweens.addCounter({ from: this.pileHold, to: 0, duration: O.pour_ms, ease: 'Quad.easeIn', onUpdate: (tw) => (this.pileHold = tw.getValue() ?? 0) });
        this.pourPile(O.pour_ms);
      } else this.pileHold = 0;
    });
  }

  /** M12 굴 앞 더미로 쏟아짐 (그림만 — 조각 수 = 모양 상수) */
  private pourPile(ms: number): void {
    const N = 10;
    for (let i = 0; i < N; i++) {
      const x = this.strip.pileX + this.px(((i * 37) % 9) * 12 - 48);
      const r = this.add.rectangle(x, this.L.battle.bottom - this.px(260 + ((i * 53) % 5) * 40), this.px(26), this.px(20), COLOR.crumb).setDepth(DEPTH.fx).setStrokeStyle(this.px(3), 0x3b2a1a);
      if (this.camOn) r.setScrollFactor(0);
      this.tweens.add({ targets: r, x: this.strip.pileX, y: this.strip.laneTop, angle: 200, scale: 0.5, delay: (ms * 0.5 * i) / N, duration: ms * 0.6, ease: 'Quad.easeIn', onComplete: () => r.destroy() });
    }
    this.fxCount += 1;
  }

  private popDebris(): void {
    this.tweens.killTweensOf(this.hudDebris);
    this.hudDebris.setScale(1.3);
    this.tweens.add({ targets: this.hudDebris, scale: 1, duration: 200, ease: 'Back.easeOut' });
  }

  /** 화면 흔들림 — 시간은 배속만큼 짧게 (M3-E) */
  private shake(ms: number, intensity: number): void {
    this.cameras.main.shake(ms / this.speed, intensity);
  }

  /** M3-E 배속 바꾸기 — 트윈 · 타이머 · 모션 최소 길이도 같은 배속 · 이 브라우저에 기억 */
  setSpeed(v: number): void {
    const first = !this.speedShown;
    const prev = first ? 1 : this.speed; // 처음 켤 때 (저장된 배속) = ×1에서 바뀐 것으로 봄
    this.speedShown = true;
    this.speed = v;
    this.tweens.timeScale = v;
    this.time.timeScale = v;
    this.ant.speed = v;
    this.sim.setTimeScale(v); // M7: 과녁 · 타이밍 창 = 실제 시간 (core 입력 — H-51 Q2)
    this.speedText?.setText(t('hud.speed', { n: v }));
    // M7-E (H-72) 과녁이 안 나오는 배속이면 "과녁 ×1" 안내 (문구가 시트에 있을 때만)
    const tg = this.cfg.battle.targets;
    const over = (s: number) => (tg?.count_max ?? 0) > 0 && tg?.max_speed !== undefined && s > tg.max_speed + 1e-9;
    this.speedHint?.setVisible(hasText('hud.targets_x1') && over(v));
    // H-76 넘는 순간 (· 처음 켤 때) 화면 위쪽 토스트 — 작은 글자는 HUD 오른쪽 위라 못 봄 (문구가 없으면 안 함)
    if (over(v) && !over(prev) && hasText('toast.targets_x1')) {
      // 처음 켤 때는 화면이 안정된 뒤 (읽기 · 첫 그리기로 프레임이 끊기면 토스트 트윈이 한 번에 지나감)
      if (first) this.speedToastWait = 0;
      else this.showSpeedToast();
    }
    this.speedBg?.setFillStyle(v > 1 ? COLOR.challenge : COLOR.menuBg, v > 1 ? 0.9 : 0.35);
    saveSpeed(v);
  }

  /** M3-E HUD 오른쪽 아래 (자동 진행 표시 왼쪽) [×1] 버튼 — InputRouter 버튼이라 강점프와 안 겹침 */
  private createSpeedButton(): void {
    const { L } = this;
    const h = L.hud.height;
    const probe = this.add.text(0, 0, t('hud.auto_on'), { fontFamily: FONT, fontSize: `${Math.round(h * 0.2)}px`, fontStyle: '900' });
    const probe2 = this.add.text(0, 0, t('hud.auto_off'), { fontFamily: FONT, fontSize: `${Math.round(h * 0.2)}px`, fontStyle: '900' });
    const autoW = Math.max(probe.width, probe2.width);
    probe.destroy();
    probe2.destroy();
    const bw = h * 0.62;
    const bh = h * 0.3;
    const cx = L.width - this.px(36) - autoW - this.px(18) - bw / 2;
    const cy = h * 0.78;
    this.speedBg = this.add.rectangle(cx, cy, bw, bh, COLOR.menuBg, 0.35).setStrokeStyle(this.px(3), 0xffffff, 0.6).setDepth(DEPTH.hud);
    this.speedText = this.add.text(cx, cy, '', { fontFamily: FONT, fontSize: `${Math.round(bh * 0.7)}px`, fontStyle: '900', color: COLOR.hudText }).setOrigin(0.5).setDepth(DEPTH.hud);
    this.speedHint = this.add
      .text(cx, h + this.px(12), hasText('hud.targets_x1') ? t('hud.targets_x1') : '', { fontFamily: FONT, fontSize: `${Math.round(h * 0.26)}px`, fontStyle: '900', color: '#ffe08a', stroke: COLOR.damageStroke, strokeThickness: this.px(10), backgroundColor: '#1b1a17aa', padding: { x: this.px(14), y: this.px(6) } })
      .setOrigin(0.5, 0)
      .setDepth(DEPTH.hud)
      .setVisible(false);
    this.router.addButton({ id: 'speed', rect: { x: cx - bw / 2, y: cy - bh / 2 - this.px(10), w: bw, h: bh + this.px(20) }, mode: 'battle', action: { type: 'cycleSpeed' }, priority: 20 });
  }

  /** I-24 기회 순간 개미 반짝 (흰 원이 퍼지며 사라짐) */
  private antFlash(): void {
    const f = this.footAt();
    const h = this.cfg.battle.ant.height_ratio * this.L.battle.height;
    const c = this.add.circle(f.x, f.y - h * 0.5, h * 0.9, 0xffffff, 0.55).setDepth(DEPTH.ant + 1);
    this.tweens.add({ targets: c, scale: 1.5, alpha: 0, duration: FX.ring.flash_ms, ease: 'Quad.easeOut', onComplete: () => c.destroy() });
  }

  /** H-61 개미 몸 가운데 (링 자리) */
  private bodyAt(): { x: number; y: number } {
    const f = this.footAt();
    return { x: f.x, y: f.y - this.cfg.battle.ant.height_ratio * this.L.battle.height * 0.55 };
  }

  /** H-61 기회 예고 — 머리 위 "!" + 화면 아래 절반 (탭 구역) 살짝 밝힘 */
  private ringAlertOn(): void {
    this.ringAlertOff();
    const L = this.L;
    const h = this.cfg.battle.ant.height_ratio * L.battle.height;
    const f = this.footAt();
    this.alert = this.add
      .text(f.x + h * 0.95, f.y - h * 1.25, t('fx.timing_alert'), { fontFamily: FONT, fontSize: `${Math.round(this.px(120))}px`, color: '#ffe08a', fontStyle: '900', stroke: COLOR.damageStroke, strokeThickness: this.px(12) })
      .setOrigin(0.5)
      .setDepth(DEPTH.fx);
    this.tweens.add({ targets: this.alert, scale: { from: 1.6, to: 1 }, duration: 160, ease: 'Back.easeOut' });
    const zone = this.cfg.battle.strong_timing?.tap_max_y ?? 0.5;
    const top = battleToScreenY(L, zone);
    this.zoneGlow = this.add.rectangle(0, top, L.width, L.groundY - top, 0xffffff, 0.12).setOrigin(0, 0).setDepth(DEPTH.ant - 2);
    this.hintShown = false;
  }

  private ringAlertOff(): void {
    this.alert?.destroy();
    this.alert = null;
    this.zoneGlow?.destroy();
    this.zoneGlow = null;
  }

  /** M8 HP 바 = core 값 (층 건물 = 지금 층 · 아니면 건물 전체) */
  private syncBuildingHp(b: NonNullable<BattleSim['building']>): void {
    const v = this.buildingView;
    if (!v) return;
    if (v.layered) v.setFloorHp(b.floorHp[0] ?? 0, b.floorMax[b.floors - b.floorHp.length] ?? b.maxHp);
    else v.setHp(b.hp, b.maxHp);
  }

  /**
   * M8-D 층 깨짐 (H-85) — 깨진 층 = 판 2조각이 좌우로 벌어지며 돌아 바닥까지 → 닿으면 파편 (벽 조각) · 먼지 · 위층 털썩 (buildingView)
   * 세기 = 층 순서 (floorFeel — core floor만) → 흔들림 · 히트스톱 (배속 상관없이) · 벌어짐. 지붕 = destroy (지금 파괴 연출)
   */
  private floorBreakFx(floor: number): void {
    const v = this.buildingView;
    const b = this.sim.building;
    if (!v || !b) return;
    const F = FX.floor_break;
    const k = floorScale(floor);
    const slabs = v.breakFloor();
    this.syncBuildingHp(b);
    this.shake(F.camera_ms, floorShake(floor));
    if (this.fxOn.hitstop) this.hitstop.add(floorHitstopMs(floor), FX.hitstop.max_ms);
    if (slabs) {
      const groundY = this.L.groundY;
      const per = [Math.ceil(F.chunk_count / 2), Math.floor(F.chunk_count / 2)];
      slabs.halves.forEach((half, i) => {
        const sx = i === 0 ? -1 : 1;
        half.setDepth(DEPTH.building);
        this.tweens.add({
          targets: half,
          x: half.x + sx * this.px(F.slab_spread_px) * k,
          y: Math.max(half.y, groundY - slabs.h * 0.25),
          angle: sx * F.slab_spin_deg,
          duration: F.slab_fall_ms,
          ease: 'Quad.easeIn',
          onComplete: () => {
            this.floorLandFx(half.x, groundY, per[i]!, v.w);
            this.tweens.add({ targets: half, alpha: 0, duration: 140, onComplete: () => half.destroy(true) });
          },
        });
        this.fxCount += 1;
      });
      this.time.delayedCall(F.drop_ms, () => this.seamDust(v));
    }
    const text = hasText('fx.floor_break'); // H-85 ① 글자 = 문구가 있을 때만 (지금 없음 — 층 칸 번쩍만)
    if (text) this.plateText(v.bottomY - this.px(260), t('fx.floor_break', { n: floor }), FX.perfect.text_px);
    if (this.fxOn.sfx && this.sfx.created) this.sfx.hit(1);
  }

  /** M8-D 판이 바닥에 닿음 — 파편 (벽 조각 → 건물 파편 → 도형 · 일개미 안 주워 감) */
  private floorLandFx(x: number, y: number, n: number, w: number): void {
    const art = this.floorDebrisArt();
    for (let i = 0; i < n; i++) {
      const size = this.px(Phaser.Math.Between(36, 64));
      const px = x + Phaser.Math.FloatBetween(-0.25, 0.25) * w;
      const o = (art ? this.debrisImage(art, px, y, size) : this.add.rectangle(px, y, size, size * 0.8, this.buildingView?.color ?? 0xcccccc).setStrokeStyle(this.px(4), COLOR.buildingDark)).setDepth(DEPTH.fx - 1);
      const dir = px < x ? -1 : 1;
      this.tweens.add({ targets: o, x: px + dir * this.px(Phaser.Math.Between(60, 200)), y: y - this.px(Phaser.Math.Between(60, 180)), angle: dir * Phaser.Math.Between(90, 240), alpha: 0, duration: 520, ease: 'Quad.easeOut', onComplete: () => o.destroy() });
      this.fxCount += 1;
    }
  }

  /** M8-D 층 이음매 먼지 — 새 맨 아래층 밑면을 따라 가로로 (dust_file 재사용 · 없으면 안 함) */
  private seamDust(v: BuildingView): void {
    const file = this.envPlan.dust;
    if (!file || !this.fxOn.envFx || !v.root.active) return;
    const F = FX.floor_break;
    for (let i = 0; i < F.dust_count; i++) {
      const x = v.root.x + (F.dust_count > 1 ? i / (F.dust_count - 1) - 0.5 : 0) * v.w * 0.9;
      const o = this.add.image(x, v.bottomY, artTextureKey(file)).setDepth(DEPTH.fx - 1).setFlipX(i % 2 === 1);
      const sc = this.px(F.dust_px) / o.width;
      o.setScale(sc * 0.5);
      this.tweens.add({ targets: o, x: x + (x < v.root.x ? -1 : 1) * this.px(F.dust_px) * 0.4, scale: sc, alpha: { from: 0.85, to: 0 }, duration: 420, ease: 'Quad.easeOut', onComplete: () => o.destroy() });
      this.fxCount += 1;
    }
  }

  /** M7-E (H-72) 받쳐! 과녁 손가락 안내 — 이 브라우저에서 처음 defend.hint_count번만 (키 · 문구가 없으면 안 함) */
  private defendHint(): void {
    const n = (FX.defend as typeof FX.defend & { hint_count?: number }).hint_count ?? 0;
    if (n <= 0 || !hasText('fx.defend_tap')) return;
    const KEY = 'crumble-ant.defend-hints';
    let shown = 0;
    try {
      shown = Number(localStorage.getItem(KEY)) || 0;
    } catch {
      /* 저장소 못 씀 — 매번 처음 */
    }
    if (shown >= n) return;
    this.touch.fingerHint(t('fx.defend_tap'));
    try {
      localStorage.setItem(KEY, String(shown + 1));
    } catch {
      /* 무시 */
    }
  }

  /** H-61 겹침 때 "탭!" — 이 브라우저에서 처음 ring.hint_count번만 */
  private ringHint(body: { x: number; y: number }): void {
    this.hintShown = true;
    const KEY = 'crumble-ant.ring-hints';
    let n = 0;
    try {
      n = Number(localStorage.getItem(KEY) ?? 0) || 0;
    } catch {
      /* 저장소 못 씀 — 매번 처음 */
    }
    if (n >= FX.ring.hint_count) return;
    try {
      localStorage.setItem(KEY, String(n + 1));
    } catch {
      /* 무시 */
    }
    this.floatText(body.x + this.px(170), body.y, t('fx.timing_hint'), '#ffffff', this.px(FX.perfect.text_px * 0.7), 900, 500, 1.3);
  }

  /** 개미 발 화면 자리 */
  private footAt(): { x: number; y: number } {
    return { x: this.L.width / 2, y: this.ant.root.y };
  }

  /** M7 과녁 남은 시간 · 타이밍 원 (core 값을 그리기만) */
  private updateTouch(): void {
    const sim = this.sim;
    if (this.touch.count > 0) this.touch.update(sim.targetLifeLeft, sim.targetLifeTotal);
    const a = sim.ant;
    if (this.touch.timingOn && a.winding && a.timingChance) {
      const f = this.footAt();
      const antW = this.cfg.battle.ant.width_ratio * this.L.width;
      if ((this.cfg.battle.strong_timing?.style ?? 'circle') === 'ring') {
        // I-24 링: 겹침 시각 = core ringAt · GOOD 폭 = timingFrom ~ timingTo (기회 도움닫기 전체 = timingTo) · H-61 = 개미 몸 중심
        const elapsed = a.timingTo - a.windupLeft;
        const hot = !a.timingUsed && elapsed >= a.timingFrom;
        const body = this.bodyAt();
        this.touch.timingUpdate(a.ringAt > 0 ? elapsed / a.ringAt : 1, hot, body.x, body.y, antW, 'ring');
        if (hot && !this.hintShown && this.touch.visible) this.ringHint(body);
      } else {
        const w = this.cfg.battle.jump.windup_s ?? 0;
        const elapsed = w - a.windupLeft;
        this.touch.timingUpdate(w > 0 ? elapsed / w : 1, !a.timingUsed && elapsed >= a.timingFrom && elapsed <= a.timingTo, f.x, f.y, antW);
      }
    } else if (this.touch.timingOn && !a.winding) this.touch.timingClear();
  }

  private dustRing(): void {
    const ring = this.add.ellipse(this.L.width / 2, this.L.groundY, this.px(120), this.px(36)).setStrokeStyle(this.px(8), 0xffffff, 0.9).setDepth(DEPTH.ant - 1);
    this.tweens.add({ targets: ring, scaleX: 3, scaleY: 2, alpha: 0, duration: 320, onComplete: () => ring.destroy() });
  }

  /**
   * M7-E 받치기 (H-66 · 콘티 PR #92) — 건물 높이 = core lift 그대로 (syncViews). 손 = 짧은 멈칫 · 흔들림 · 위 팔 밀기 · 위 팔 손끝 번쩍 · 먼지 · "버텨!"
   * 체인 순서마다 글자 · 흔들림 + chain_grow (그림만) · 자동 = 먼지만 × auto_scale
   */
  private defendFx(e: Extract<BattleEvent, { type: 'defend' }>): void {
    const v = this.buildingView;
    if (!v) return;
    // I-32 건물 = core는 바로 올라감 · 그림만 ease-out (lift_ms — 키 없으면 바로) · 개미 반동 찌그러짐 (recoil_* — 키 없으면 없음)
    const R = FX.defend as typeof FX.defend & { lift_ms?: number; recoil_squash?: number; recoil_ms?: number };
    if ((R.lift_ms ?? 0) > 0) v.push(-e.lift * this.L.battle.height, R.lift_ms!);
    if (!e.auto && R.recoil_squash !== undefined && (R.recoil_ms ?? 0) > 0) this.ant.recoil(R.recoil_squash, R.recoil_ms!);
    if (!this.touch.visible) return;
    const D = FX.defend;
    const y = v.bottomY;
    const s = e.auto ? D.auto_scale : 1;
    this.defendDust(y, Math.max(1, Math.round(D.dust_count * s)), s);
    if (e.auto) return;
    const grow = 1 + D.chain_grow * (e.n - 1);
    this.hitstop.add(D.hitstop_ms, FX.hitstop.max_ms);
    this.shake(D.shake_ms, (this.px(D.shake_px) * grow) / this.L.width);
    this.ant.pushUp(D.arm_deg, D.pose_ms);
    for (const slot of [1, 2]) {
      const c = this.add.circle(this.ant.strikeX(slot), y, this.px(34), 0xffffff, 0.9).setDepth(DEPTH.fx - 1);
      this.tweens.add({ targets: c, scale: 1.8, alpha: 0, duration: D.pose_ms, ease: 'Quad.easeOut', onComplete: () => c.destroy() });
      this.fxCount += 1;
    }
    this.floatText(this.L.width / 2, y - this.px(70), t('fx.defend_hold'), '#ffffff', this.px(D.text_px * grow), 900, 650);
    this.fxCount += 3;
  }

  /** M7-E 받치기 먼지 — 건물 밑면 양옆으로 퍼짐 (도형 · 연출 전용 난수) */
  private defendDust(y: number, count: number, scale: number): void {
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = this.L.width / 2 + side * this.px(Phaser.Math.Between(60, 200));
      const c = this.add.circle(x, y, this.px(Phaser.Math.Between(14, 26)) * scale, 0xf3ead8, 0.85).setStrokeStyle(this.px(3), COLOR.buildingDark, 0.5).setDepth(DEPTH.fx - 1);
      this.tweens.add({ targets: c, x: x + side * this.px(120) * scale, y: y + this.px(Phaser.Math.Between(-30, 30)), alpha: 0, scale: 1.6, duration: 420, ease: 'Quad.easeOut', onComplete: () => c.destroy() });
      this.fxCount += 1;
    }
  }

  /** M7-E 받치기 놓침 — "놓침" + 건물이 툭 내려앉는 흔들림 (그림만 · 벌 없음) */
  private defendMiss(): void {
    const v = this.buildingView;
    if (!v || !this.touch.visible) return;
    const D = FX.defend;
    v.push(-this.px(D.miss_drop_px), D.miss_ms);
    this.floatText(this.L.width / 2, v.bottomY - this.px(70), t('fx.defend_miss'), '#ffc9b8', this.px(D.text_px * 0.8), 900, 650);
    this.fxCount += 2;
  }

  private floatText(x: number, y: number, text: string, color: string, size: number, weight = 900, ms = 750, popScale = 1.25): Phaser.GameObjects.Text {
    const tx = this.add
      .text(x, y, text, { fontFamily: FONT, fontSize: `${size}px`, color, fontStyle: `${weight}`, stroke: COLOR.damageStroke, strokeThickness: Math.max(this.px(6), size / 7) })
      .setOrigin(0.5)
      .setDepth(DEPTH.fx);
    this.tweens.add({ targets: tx, y: y - this.px(110), alpha: { from: 1, to: 0 }, scale: { from: popScale, to: 1 }, duration: ms, ease: 'Quad.easeOut', onComplete: () => tx.destroy() });
    return tx;
  }

  /** "와르르!" — 대비 켬이면 어두운 받침 판 + 굵은 테두리 (잼병 L-05) */
  private crumbleText(y: number): void {
    this.plateText(y, t('fx.crumble'), FX.crumble_text.px);
  }

  /** "와르르!" · M7 "PERFECT!" — 받침 판 + 굵은 테두리 (L-05). 대비 끔 = M1 글자 */
  private plateText(y: number, text: string, px: number, ms: number = FX.crumble_text.ms, fixed = false): void {
    const c = FX.crumble_text;
    if (!this.fxOn.contrast) {
      this.floatText(this.L.width / 2, y, text, '#ffe08a', this.px(px), 900, c.ms); // M1
      return;
    }
    const tx = this.add
      .text(0, 0, text, { fontFamily: FONT, fontSize: `${Math.round(this.px(px))}px`, color: '#ffe08a', fontStyle: '900', stroke: '#2a1a0c', strokeThickness: this.px(c.stroke_px) })
      .setOrigin(0.5)
      .setShadow(0, this.px(6), '#000000', this.px(10), true, true);
    const pad = this.px(24);
    const plate = this.add.graphics();
    plate.fillStyle(0x000000, c.plate_alpha);
    plate.fillRoundedRect(-tx.width / 2 - pad, -tx.height / 2 - pad / 2, tx.width + pad * 2, tx.height + pad, this.px(28));
    const box = this.add.container(this.L.width / 2, y, [plate, tx]).setDepth(DEPTH.fx);
    if (fixed && this.camOn) box.setScrollFactor(0, 0, true); // M9 화면에 붙는 글자 (우르르!)
    this.fxCount += 1;
    this.tweens.add({ targets: box, y: y - this.px(110), alpha: { from: 1, to: 0 }, scale: { from: 1.25, to: 1 }, duration: ms, ease: 'Quad.easeOut', onComplete: () => box.destroy(true) });
  }

  /** M11 탑 와르르 — "탑 와르르!" (받침 · 화면 고정) + 큰 흔들림 + 잔해 "+N" (H-98 · 층 와르르 = M8-D 그대로) */
  private towerBreakFx(reward: number): void {
    const T = FX.tower;
    const y = this.L.battle.top + this.L.battle.height * 0.38; // 스테이지 알림 (위) 아래
    if (hasText('fx.tower_break')) this.plateText(y, t('fx.tower_break'), T.break_px, T.break_ms, true);
    if (reward > 0 && hasText('fx.tower_bonus')) {
      const n = this.floatText(this.L.width / 2, y + this.px(170), t('fx.tower_bonus', { n: reward }), COLOR.popup, this.px(84), 900, T.break_ms);
      if (this.camOn) n.setScrollFactor(0);
    }
    this.cameras.main.shake(T.break_shake_ms / this.speed, T.break_shake_intensity, true); // 파괴 흔들림을 덮어씀
  }

  /** M2 D — "N HIT!" (2타부터 · 칠 때마다 튕김 · 마지막 타격 뒤 combo.ms 지나면 숨김) */
  private showCombo(combo: number): void {
    const c = FX.combo;
    if (combo < c.min_show) return;
    if (!this.comboText) {
      this.comboText = this.add
        .text(0, 0, '', { fontFamily: FONT, fontSize: `${Math.round(this.px(c.text_px))}px`, color: '#ffffff', fontStyle: '900', stroke: '#b3382a', strokeThickness: this.px(10) })
        .setOrigin(0, 0.5)
        .setDepth(DEPTH.fx);
      this.fxCount += 1;
    }
    const b = this.buildingView;
    const bw = this.cfg.battle.building.width_ratio * this.L.width;
    const x = this.L.width / 2 + bw / 2 - this.px(40);
    const y = (b ? b.root.y : this.L.groundY) - this.px(40);
    const tx = this.comboText;
    tx.setText(t('fx.combo', { n: combo })).setPosition(Math.min(x, this.L.width - tx.width - this.px(16)), y).setVisible(true).setAlpha(1);
    this.tweens.killTweensOf(tx);
    tx.setScale(c.pop_scale);
    this.tweens.add({ targets: tx, scale: 1, duration: 140, ease: 'Back.easeOut' });
    this.comboHideAt = this.time.now + c.ms;
    this.fxCount += 1;
  }

  /** M2 F — 타격점(건물 밑면)에서 작은 조각 · 먼지 */
  /** M3-D B' — 무기 끝 x · 건물 밑면 y에 충격 별 · 건물 그림 밀림 · (마무리 · 마지막 일격) 큰 조각 */
  /** M6 지금 건물의 파편 그림 (끔 · 그림 건물 아님 · 파일 없음 = null → 도형 조각) */
  private debrisArt(): { key: string; tint: number | null } | null {
    if (!this.fxOn.envFx) return null;
    const a = this.buildingViewRow ? this.envPlan.buildings[this.buildingViewRow] : null;
    return a?.debris ? { key: artTextureKey(a.debris), tint: a.tint } : null;
  }

  /** M8-D 층 깨짐 파편 그림 (building_art floor_debris_file → 건물 파편 · 끔 · 그림 없음 = null) */
  private floorDebrisArt(): { key: string; tint: number | null } | null {
    if (!this.fxOn.envFx) return null;
    const a = this.buildingViewRow ? this.envPlan.buildings[this.buildingViewRow] : null;
    return a?.floorDebris ? { key: artTextureKey(a.floorDebris), tint: a.tint } : null;
  }

  /** 파편 그림 한 조각 — 폭 = 도형 조각 크기 × size_mult · 좌우 뒤집기 (반복 티 줄이기) · 7 · 8은 건물 색 그대로 곱하기 */
  private debrisImage(art: { key: string; tint: number | null }, x: number, y: number, size: number): Phaser.GameObjects.Image {
    const im = this.add.image(x, y, art.key);
    im.setScale((size * FX.debris_img.size_mult) / im.width).setFlipX(Math.random() < FX.debris_img.flip_ratio);
    if (art.tint !== null) im.setTint(art.tint);
    this.fxCount += 1;
    return im;
  }

  /** M6 마지막 일격 충격파 링 — 타격점에서 퍼지며 사라짐 */
  private finalRing(x: number, y: number): void {
    const file = this.envPlan.ring;
    if (!file || !this.fxOn.envFx) return;
    const d = this.px(FX.final_ring.px);
    const ring = this.add.image(x, y, artTextureKey(file)).setDepth(DEPTH.fx);
    const full = d / ring.width;
    ring.setScale(full * 0.2);
    this.tweens.add({ targets: ring, scale: full, alpha: { from: 1, to: 0 }, duration: FX.final_ring.ms, ease: 'Quad.easeOut', onComplete: () => ring.destroy() });
    this.fxCount += 1;
  }

  /** M6 파괴 먼지 — 건물 밑면 둘레로 퍼지며 사라짐 */
  private destroyDust(x: number, y: number): void {
    const file = this.envPlan.dust;
    if (!file || !this.fxOn.envFx) return;
    const f = FX.destroy_dust;
    for (let i = 0; i < f.count; i++) {
      const o = this.add.image(x, y, artTextureKey(file)).setDepth(DEPTH.fx - 1).setFlipX(i % 2 === 1);
      const k = this.px(f.px) / o.width;
      o.setScale(k * 0.6);
      const ang = Math.PI * (f.count > 1 ? i / (f.count - 1) : 0.5); // 좌 → 우 반원 (위쪽)
      const sp = this.px(f.spread_px);
      this.tweens.add({ targets: o, x: x - Math.cos(ang) * sp, y: y - Math.sin(ang) * sp * 0.5, scale: k, alpha: { from: 0.9, to: 0 }, duration: f.ms, ease: 'Quad.easeOut', onComplete: () => o.destroy() });
      this.fxCount += 1;
    }
  }

  private impact(kind: StrikeKind, slot: number, stretch: number): void {
    const v = this.buildingView;
    if (!v) return;
    const k = impactScale(kind);
    const x = Phaser.Math.Clamp(this.ant.strikeX(slot, stretch), v.root.x - v.w / 2, v.root.x + v.w / 2);
    const y = v.bottomY;
    const im = FX.impact;
    const file = ART_DATA.config.impact_file;
    const r = this.px(im.star_px) * k;
    const star: Phaser.GameObjects.Image | Phaser.GameObjects.Star =
      file && this.textures.exists(artTextureKey(file))
        ? this.add.image(x, y, artTextureKey(file)).setDisplaySize(r * 2, r * 2)
        : this.add.star(x, y, im.points, r * im.inner_ratio, r, COLOR.impact).setStrokeStyle(this.px(6), COLOR.buildingDark);
    star.setDepth(DEPTH.fx).setScale(star.scaleX * 0.4, star.scaleY * 0.4).setAngle(Phaser.Math.Between(0, 45));
    const sx = star.scaleX / 0.4;
    const sy = star.scaleY / 0.4;
    this.tweens.add({ targets: star, scaleX: sx * 1.2, scaleY: sy * 1.2, alpha: 0, duration: im.ms, ease: 'Quad.easeOut', onComplete: () => star.destroy() });
    v.push(this.px(im.push_px) * k, im.push_ms);
    this.fxCount += 2;
    if (dropsChunks(kind)) this.burstChunks(x, y);
  }

  /** M3-D B' 큰 조각 — 작은 파편(F)과 같은 움직임 · 크기만 큼 */
  private burstChunks(x: number, y: number): void {
    const f = FX.finisher;
    const d = FX.hit_debris;
    const art = this.debrisArt();
    for (let i = 0; i < f.chunk_count; i++) {
      const size = this.px(f.chunk_px) * Phaser.Math.FloatBetween(0.8, 1.15);
      const o = (art ? this.debrisImage(art, x, y, size) : this.add.rectangle(x, y, size, size * 0.8, this.buildingView?.color ?? 0xcccccc).setStrokeStyle(this.px(5), COLOR.buildingDark)).setDepth(DEPTH.fx - 1);
      const ang = Phaser.Math.FloatBetween(Math.PI * 0.2, Math.PI * 0.8);
      const sp = this.px(d.speed_px) * (d.life_ms / 1000);
      this.tweens.add({ targets: o, x: o.x + Math.cos(ang) * sp * (i % 2 ? 1 : -1), y: o.y + Math.sin(ang) * sp, alpha: 0, angle: Phaser.Math.Between(-200, 200), duration: d.life_ms, ease: 'Quad.easeOut', onComplete: () => o.destroy() });
      this.fxCount += 1;
    }
  }

  private burstHitDebris(y: number): void {
    const d = FX.hit_debris;
    for (let i = 0; i < d.count; i++) {
      const size = this.px(d.size_px) * Phaser.Math.FloatBetween(0.6, 1.2);
      const dust = i % 2 === 1;
      const o = dust
        ? this.add.circle(this.L.width / 2, y, size * 0.7, 0xffffff, 0.8)
        : this.add.rectangle(this.L.width / 2, y, size, size, this.buildingView?.color ?? 0xcccccc).setStrokeStyle(2, COLOR.buildingDark);
      o.setDepth(DEPTH.fx - 1);
      const ang = Phaser.Math.FloatBetween(Math.PI * 0.15, Math.PI * 0.85); // 아래쪽 반원으로 튐
      const sp = this.px(d.speed_px) * Phaser.Math.FloatBetween(0.6, 1.1) * (d.life_ms / 1000);
      this.tweens.add({ targets: o, x: o.x + Math.cos(ang) * sp * (i % 2 ? 1 : -1), y: o.y + Math.sin(ang) * sp, alpha: 0, angle: Phaser.Math.Between(-180, 180), duration: d.life_ms, ease: 'Quad.easeOut', onComplete: () => o.destroy() });
      this.fxCount += 1;
    }
  }

  /** strong = 밝은 하늘 위에서도 읽히게 진한 받침 + 테두리 (L-05 — H-76 "과녁은 ×1에서만") */
  private showToast(text: string, color = '#ffffff', holdMs = 1500, strong = false): void {
    this.toast?.destroy(true);
    const { L } = this;
    const tx = this.add.text(0, 0, text, { fontFamily: FONT, fontSize: `${Math.round(this.px(strong ? 52 : 46))}px`, color, fontStyle: '900', ...(strong ? { stroke: COLOR.damageStroke, strokeThickness: this.px(10) } : {}) }).setOrigin(0.5);
    const pad = this.px(28);
    const bg = this.add.rectangle(0, 0, tx.width + pad * 2, tx.height + pad, COLOR.toastBg, strong ? 0.85 : 0.55);
    if (strong) bg.setStrokeStyle(this.px(4), 0xffe08a, 0.9);
    const c = this.add.container(L.width / 2, L.battle.top + L.battle.height * 0.2, [bg, tx]).setDepth(DEPTH.fx);
    if (this.camOn) c.setScrollFactor(0, 0, true); // M9 토스트 = 화면에 붙음
    this.toast = c;
    c.setAlpha(0);
    this.tweens.add({ targets: c, alpha: 1, duration: 120 });
    this.tweens.add({
      targets: c,
      alpha: 0,
      delay: holdMs,
      duration: 300,
      onComplete: () => {
        if (this.toast === c) this.toast = null;
        c.destroy(true);
      },
    });
  }

  private refreshHud(): void {
    const { sim, L } = this;
    if (this.nestDot) {
      const canBuy = sim.cfg.upgrades.rows.some((r) => isWorkerRow(r) && buyCheck(sim.cfg, sim.levels, sim.wallet, r.upgrade_id).result === 'ok');
      this.nestDot.setVisible(sim.pile >= FX.nest.dot_pile || canBuy);
    }
    const s = sim.stage;
    this.hudStage.setText(t('hud.stage', { n: s.stage }));
    // 진행도 점
    const g = this.hudPips;
    g.clear();
    const r = L.hud.height * 0.07;
    for (let i = 0; i < s.toClear; i++) {
      g.fillStyle(i < s.destroyed ? COLOR.pipOn : COLOR.pipOff, 1);
      g.fillCircle(this.px(36) + r + i * r * 3, L.hud.height * 0.78, r);
    }
    const a = sim.ant;
    const ratio = a.hp / a.maxHp;
    this.hudHpFill.scaleX = Math.max(0, ratio);
    this.hudHpFill.fillColor = ratio > 0.3 ? COLOR.hpFill : COLOR.hpLow;
    this.hudHpText.setText(`${Math.ceil(a.hp)} / ${a.maxHp}`);
    this.hudAuto.setText(t(s.autoAdvance ? 'hud.auto_on' : 'hud.auto_off'));
    this.hudDebris.setText(t('hud.debris', { n: sim.wallet - Math.round(this.hudHold) })); // M12 [받기] 전 = 들어오기 전 숫자
    this.hudAuto.setColor(s.autoAdvance ? COLOR.autoOn : COLOR.autoOff);

    const show = sim.challengeAvailable;
    if (this.challengeBtn.visible !== show) this.challengeBtn.setVisible(show);
    if (show) this.challengeSub.setText(t('challenge.sub', { n: s.stage + 1 }));
  }

  /** scripts/ci_smoke.mjs 확인용 — core 값을 DOM에 남긴다 (view가 세지 않음: 파괴 수는 core 누적값) */
  /** M4 [강화] → 패널 (전투는 뒤에서 계속 · 강점프 막힘) */
  openUpgrade(): void {
    if (this.upgradePanel.isOpen) return;
    this.router.setMode('upgrade');
    this.upgradePanel.open();
  }

  private markForSmoke(): void {
    this.frames += 1;
    if (this.frames % 10 !== 0) return;
    const host = this.game.canvas.parentElement;
    host?.setAttribute('data-frames', String(this.frames));
    host?.setAttribute('data-destroyed', String(this.sim.totalDestroyed));
  }

  private debugLines(): string {
    const { sim } = this;
    const a = sim.ant;
    const b = sim.building;
    return [
      `speed ×${this.speed} (실제 ×${this.realSpeed.toFixed(2)})`,
      `t=${sim.time.toFixed(1)} stage=${sim.stage.stage} ${sim.stage.destroyed}/${sim.stage.toClear} auto=${sim.stage.autoAdvance} chal=${sim.stage.challenging}`,
      `ant ${a.phase} y=${a.y.toFixed(3)} hp=${a.hp} contact=${a.contact} nextArm=${a.nextArm + 1}`,
      b ? `bld#${b.id} ${b.state} y=${b.y.toFixed(3)} hp=${b.hp}/${b.maxHp}` : `bld - spawnIn=${sim.spawnTimer.toFixed(2)}`,
    ].join('\n');
  }
}
