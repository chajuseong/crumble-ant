// 와르르 개미 — src/data/*.json 검증
// 사용: npm run data:check   (npm run data는 변환 뒤 이 검증을 같이 돈다)
// 새 시트를 추가하면: build_data.mjs SHEETS에 한 줄 + 아래 REQUIRED · 검사에 한 줄
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

// 있어야 하는 JSON (build_data.mjs SHEETS의 out과 같아야 함)
export const REQUIRED = ["buildings", "stages", "game_config", "ui_strings", "fx_config", "art_config", "ant_parts", "ant_mounts", "weapons", "ant_loadout", "upgrades", "building_art", "stage_pool"];

// M3 아트 — 파츠 이름 · 파일 이름 규칙 (docs/art.md §3)
export const ART_PARTS = ["body", "head_normal", "head_hit", "head_down", "arm", "leg"];
export const ART_MOUNTS = ["leg_l", "leg_r", "arm_1", "arm_2", "arm_3", "arm_4", "body", "head"];
const ID = /^[a-z0-9_]+$/;
const HEX = /^#[0-9a-f]{6}$/;

const KEY_PART = /^[a-z][a-z0-9_]*$/;   // 키 조각: 영문 소문자 · 숫자 · _ (점 묶음의 각 조각)
const isPlainObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const isNum = (v) => typeof v === "number" && Number.isFinite(v);

// game_config 필수 키: [키, 종류, 조건] — 종류 int · num · bool · str · int4 (정수 4개 배열)
// 조건: gt = 초과 · min = 이상 · max = 이하 (PR #2 validateConfig 규칙을 옮김)
const CONFIG_KEYS = [
  ["layout.frame_width", "int", { gt: 0 }],
  ["layout.frame_height", "int", { gt: 0 }],
  ["layout.hud_ratio", "num", { gt: 0, max: 1 }],
  ["layout.battle_ratio", "num", { gt: 0, max: 1 }],
  ["layout.strip_ratio", "num", { gt: 0, max: 1 }],
  ["layout.strip_menu_height_ratio", "num", { gt: 0, max: 1 }],
  ["layout.challenge_button_y_ratio", "num", { min: 0, max: 1 }],
  ["battle.ant.max_hp", "int", { gt: 0 }],
  ["battle.ant.height_ratio", "num", { gt: 0, max: 0.5 }],
  ["battle.ant.width_ratio", "num", { gt: 0, max: 1 }],
  ["battle.ant.down_duration_s", "num", { min: 0 }],
  ["battle.ant.refill_hp_on_stage_start", "bool"],
  ["battle.jump.height_ratio", "num", { gt: 0, max: 1 }],
  // M9 높이 (I-29 · H-95) — 천장 1 = 지금 · 카메라 · 신기록 빈칸 = 끔
  ["battle.jump.ceiling_y", "num", { min: 1, max: 5 }],
  ["battle.record.debris_per_height", "int", { min: 0 }],
  // M11 탑 (I-36 · H-98) — every_clears 빈칸 = 끔
  ["battle.tower.floors", "int", { min: 1, max: 20 }], ["battle.tower.hp_pct", "int", { min: 1 }], ["battle.tower.weight_pct", "int", { min: 1 }],
  ["battle.tower.fall_pct", "int", { min: 1, max: 100 }], ["battle.tower.reward_pct", "int", { min: 0 }],
  ["battle.jump.speed_ratio_per_s", "num", { gt: 0 }],
  ["battle.jump.ground_delay_s", "num", { min: 0 }],
  ["battle.jump.windup_s", "num", { min: 0 }],
  ["battle.strong_jump.height_mult", "num", { gt: 0 }],
  ["battle.strong_jump.speed_mult", "num", { gt: 0 }],
  ["battle.strong_jump.cooldown_s", "num", { min: 0 }],
  // M7 터치 개편 (I-23 · H-51) — 강점프 = 도움닫기 타이밍 · 터치 과녁 · 시드 난수
  ["battle.strong_jump.mode", "str", { oneOf: ["tap", "timing"] }],
  ["battle.strong_timing.chance_pct", "int", { min: 0, max: 100 }],
  ["battle.strong_timing.min_gap_jumps", "int", { min: 0 }],
  ["battle.strong_timing.window_to", "num", { gt: 0, max: 1 }],
  ["battle.strong_timing.window_s", "num", { gt: 0 }],
  ["battle.targets.chance_pct", "int", { min: 0, max: 100 }],
  ["battle.targets.count_min", "int", { min: 0, max: 6 }],
  ["battle.targets.count_max", "int", { min: 0, max: 6 }],
  ["battle.targets.life_s", "num", { gt: 0 }],
  ["battle.targets.radius_ratio", "num", { gt: 0, max: 0.25 }],
  ["battle.targets.min_dist_ratio", "num", { min: 0, max: 0.5 }],
  ["battle.targets.miss_limit", "int", { min: 1 }],
  ["battle.targets.perfect_bonus_strikes", "int", { min: 0 }],
  ["battle.rng_seed", "int", { min: 1, max: 4294967295 }],
  // M7 링 (I-24 · H-56)
  ["battle.strong_jump.perfect_height_mult", "num", { gt: 0 }],
  ["battle.strong_timing.style", "str", { oneOf: ["circle", "ring"] }],
  ["battle.strong_timing.ring_s", "num", { gt: 0 }],
  ["battle.strong_timing.perfect_s", "num", { gt: 0 }],
  ["battle.strong_timing.good_s", "num", { gt: 0 }],
  ["battle.strong_timing.tap_max_y", "num", { gt: 0, max: 0.9 }],
  ["battle.targets.end_on_hang", "bool"],
  ["battle.targets.lead_s", "num", { min: 0 }],
  // M7-D (I-26 · H-61)
  ["battle.targets.mode", "str", { oneOf: ["building", "chain"] }],
  ["battle.targets.chain_life_s", "num", { gt: 0 }],
  ["battle.targets.chain_life_step", "num", { min: 0 }],
  ["battle.targets.chain_hold", "bool"],
  ["battle.targets.chain_max_speed", "num", { gt: 0 }],
  ["battle.targets.max_speed", "num", { gt: 0 }],
  // M7-E 받치기 · 탭 길 (I-28 · H-69) — strike · zone = 꺼진 채 (지금 그대로)
  ["battle.targets.action", "str", { oneOf: ["strike", "defend"] }],
  ["battle.targets.tap_route", "str", { oneOf: ["zone", "state"] }],
  ["battle.defend.push_power", "num", { gt: 0 }],
  ["battle.defend.push_s", "num", { min: 0 }],
  ["battle.defend.decay_pct", "int", { min: 0, max: 99 }],
  ["battle.defend.max_per_building", "int", { min: 1 }],
  ["battle.defend.lift_max_y", "num", { gt: 0 }], // 위 상한 없음 — M9 월드 좌표 (I-29)
  ["battle.defend.auto_power_ratio", "num", { min: 0, max: 1 }],
  ["battle.defend.auto_pct", "int", { min: 0, max: 100 }],
  ["battle.defend.target_dx_ratio", "num", { min: 0, max: 0.5 }],
  ["battle.defend.target_dy_ratio", "num", { min: 0 }],
  ["battle.defend.target_jitter_ratio", "num", { min: 0 }],
  ["battle.defend.recoil_fall_mult", "num", { gt: 0 }], // I-32 반동
  ["battle.arm_damage", "int4", { min: 0 }],
  ["battle.strike_interval_s", "num", { gt: 0 }],
  ["battle.strike_interval_min_s", "num", { gt: 0 }],
  ["battle.combo_window_s", "num", { gt: 0 }],
  ["battle.arm_order_resets_each_jump", "bool"],
  ["battle.landing_damage_coeff", "num", { min: 0 }],
  ["battle.building.height_ratio", "num", { gt: 0, max: 1 }],
  ["battle.building.width_ratio", "num", { gt: 0, max: 1 }],
  ["battle.building.spawn_bottom_ratio", "num", { gt: 0 }],
  ["battle.building.spawn_delay_s", "num", { min: 0 }],
  ["battle.building.landed_linger_s", "num", { min: 0 }],
  // M8 나오는 간격 흔들기 · 연달아 (I-25 · H-62) — 0 = 끔
  ["battle.building.spawn_jitter_ratio", "num", { min: 0, max: 0.9 }],
  ["battle.building.double_pct", "int", { min: 0, max: 100 }],
  ["battle.building.double_delay_s", "num", { min: 0 }],
  // M8-W 줄줄이 웨이브 (I-35 · H-88) — 무게 0 · 보너스 0 = 끔
  ["battle.wave.weight_coef", "num", { min: 0 }],
  ["battle.wave.chain_bonus_pct", "int", { min: 0 }],
  ["battle.wave.chain_bonus_cap_pct", "int", { min: 0 }],
  ["battle.wave.land_ends_wave", "bool"],
  ["stage.beyond_last_row", "str", { oneOf: ["repeat_last"] }],
  ["input.strip_tap_slop_ratio", "num", { gt: 0, max: 1 }],
  ["input.strip_tap_max_ms", "num", { gt: 0 }],
  ["input.strip_swipe_min_dy_ratio", "num", { gt: 0, max: 1 }],
  ["input.strip_swipe_max_ms", "num", { gt: 0 }],
  ["input.nest_swipe_up_min_dy_ratio", "num", { gt: 0, max: 1 }],
  ["strip.worker_speed_ratio_per_s", "num", { gt: 0 }],
  ["strip.worker_size_ratio", "num", { gt: 0, max: 1 }],
  ["strip.worker_gap_ratio", "num", { min: 0, max: 1 }],
  ["strip.ambient_spawn_interval_s", "num", { gt: 0 }],
  ["strip.debris_pieces", "int", { min: 0 }],
  ["strip.debris_pickup_s", "num", { min: 0 }],
  ["strip.burrow_x_ratio", "num", { gt: 0, max: 1 }],
  ["strip.popup_rise_ratio", "num", { min: 0 }],
  ["strip.popup_duration_s", "num", { gt: 0 }],
  ["economy.carry_delay_s", "num", { min: 0 }],
  ["economy.carry_ants", "int", { min: 1 }], // M7-E 운반 개미마다 돈 (I-30)
  ["economy.carry_interval_s", "num", { min: 0 }],
  ["economy.start_debris", "int", { min: 0 }],
  // M12 오프라인 보상 (I-37) — max_hours 빈칸 = 끔
  ["economy.offline.min_away_s", "int", { min: 0 }], ["economy.offline.rate_pct", "int", { min: 1, max: 100 }], ["economy.offline.carry_on", "bool"],
  ["speed.levels", "levels"],
];

// fx_config 필수 키 (M2 타격 연출 — view만 읽음, core 결과와 무관)
const FX_KEYS = [
  ["hitstop.hit_ms", "int", { min: 0 }], ["hitstop.final_ms", "int", { min: 0 }], ["hitstop.max_ms", "int", { min: 0 }],
  ["flash.alpha", "num", { min: 0, max: 1 }], ["flash.ms", "int", { min: 0 }],
  ["building_shake.px", "num", { min: 0 }], ["building_shake.ms", "int", { min: 0 }],
  ["crack.steps", "int", { min: 1 }],
  ["camera.hit_ms", "int", { min: 0 }], ["camera.hit_intensity", "num", { min: 0, max: 0.1 }],
  ["camera.final_ms", "int", { min: 0 }], ["camera.final_intensity", "num", { min: 0, max: 0.1 }],
  ["camera.destroy_ms", "int", { min: 0 }], ["camera.destroy_intensity", "num", { min: 0, max: 0.1 }],
  ["combo.min_show", "int", { min: 1 }], ["combo.text_px", "num", { gt: 0 }], ["combo.pop_scale", "num", { gt: 0 }], ["combo.ms", "int", { min: 0 }],
  ["damage.pop_scale", "num", { gt: 0 }], ["damage.text_px", "num", { gt: 0 }], ["damage.ms", "int", { min: 0 }],
  ["arm.stretch", "num", { gt: 0 }],
  ["punch.stretch", "num", { gt: 0 }], ["punch.fist_scale", "num", { gt: 0 }], ["punch.ms", "int", { min: 0 }],
  ["hit_debris.count", "int", { min: 0 }], ["hit_debris.speed_px", "num", { min: 0 }], ["hit_debris.life_ms", "int", { min: 0 }], ["hit_debris.size_px", "num", { gt: 0 }],
  ["crumble_text.px", "num", { gt: 0 }], ["crumble_text.plate_alpha", "num", { min: 0, max: 1 }], ["crumble_text.stroke_px", "num", { min: 0 }], ["crumble_text.ms", "int", { min: 0 }],
  ["sfx.volume", "num", { min: 0, max: 1 }], ["sfx.hit_hz", "num", { gt: 0 }], ["sfx.hit_ms", "int", { gt: 0 }], ["sfx.final_hz", "num", { gt: 0 }], ["sfx.final_ms", "int", { gt: 0 }],
  ["sfx.crumble_ms", "int", { gt: 0 }], ["sfx.combo_pitch_step", "num", { min: 0 }], ["sfx.combo_pitch_max", "int", { min: 0 }],
  // M3-C 모션 (H-21)
  ["motion.blend_ms", "int", { min: 0 }],
  ["motion.crouch.lead_s", "num", { min: 0 }], ["motion.crouch.body_drop", "num", { min: 0, max: 0.5 }], ["motion.crouch.leg_fold_deg", "num", { min: -90, max: 90 }],
  ["motion.launch.ms", "int", { min: 0 }], ["motion.launch.stretch", "num", { gt: 0 }],
  ["motion.rise.leg_tuck_deg", "num", { min: -90, max: 90 }], ["motion.rise.arm_gather", "num", { min: 0, max: 1 }],
  ["motion.hang.leg_dangle_deg", "num", { min: -90, max: 90 }], ["motion.hang.sway_deg", "num", { min: 0, max: 45 }],
  ["motion.fall.leg_spread_deg", "num", { min: -90, max: 90 }], ["motion.fall.arm_spread", "num", { gt: 0 }],
  ["motion.land.squash", "num", { gt: 0, max: 1 }], ["motion.land.ms", "int", { min: 0 }],
  ["motion.strike.span", "num", { gt: 0, max: 1 }], ["motion.strike.pull_ratio", "num", { min: 0, max: 1 }], ["motion.strike.thrust_ratio", "num", { gt: 0, max: 1 }],
  ["motion.strike.pull_deg", "num", { min: 0, max: 90 }], ["motion.strike.weapon_spin_deg", "num", { min: -180, max: 180 }], ["motion.strike.min_pull_ms", "int", { min: 0 }],
  ["motion.strike.body_tilt_deg", "num", { min: 0, max: 45 }], ["motion.strike.art_stretch_max", "num", { min: 1 }], ["motion.strike.art_thrust", "num", { min: 0, max: 1 }],
  ["motion.strong_scale", "num", { gt: 0 }],
  // M3-D 공격 손맛 (H-27)
  ["hitstop.hit_ratio_max", "num", { gt: 0, max: 1 }],
  ["finisher.every", "int", { min: 1 }], ["finisher.hitstop_ms", "int", { min: 0 }],
  ["finisher.camera_ms", "int", { min: 0 }], ["finisher.camera_intensity", "num", { min: 0, max: 0.1 }],
  ["finisher.stretch_mult", "num", { gt: 0 }], ["finisher.star_scale", "num", { gt: 0 }],
  ["finisher.chunk_count", "int", { min: 0 }], ["finisher.chunk_px", "num", { gt: 0 }],
  ["finisher.sfx_hz", "num", { gt: 0 }], ["finisher.sfx_ms", "int", { gt: 0 }],
  ["impact.star_px", "num", { gt: 0 }], ["impact.inner_ratio", "num", { gt: 0, max: 1 }], ["impact.points", "int", { min: 3 }], ["impact.ms", "int", { min: 0 }],
  ["impact.push_px", "num", { min: 0 }], ["impact.push_ms", "int", { min: 0 }],
  // M3-E 배속 (H-28)
  ["speed_fx.light_from", "num", { gt: 1 }], ["speed_fx.hit_sfx_every", "int", { min: 1 }], ["motion.strike.min_wall_ms", "int", { min: 0 }],
  // M6 파괴 그림 이펙트 (H-42)
  ["final_ring.px", "num", { gt: 0 }], ["final_ring.ms", "int", { gt: 0 }],
  ["destroy_dust.count", "int", { min: 0 }], ["destroy_dust.px", "num", { gt: 0 }], ["destroy_dust.spread_px", "num", { min: 0 }], ["destroy_dust.ms", "int", { gt: 0 }],
  ["debris_img.size_mult", "num", { gt: 0 }], ["debris_img.flip_ratio", "num", { min: 0, max: 1 }],
  // M7 과녁 · 타이밍 원 · PERFECT (H-51)
  ["target.px", "num", { gt: 0 }], ["timing.ring_px", "num", { gt: 0 }], ["perfect.text_px", "num", { gt: 0 }],
  ["ring.px", "num", { gt: 0 }], ["ring.flash_ms", "int", { min: 0 }],
  ["ring.body_px", "num", { gt: 0 }], ["ring.hint_count", "int", { min: 0 }],
  // M7-E 받치기 연출 · 링 받침 (H-66)
  ["defend.target_px", "num", { gt: 0 }], ["defend.pop_scale", "num", { gt: 0 }], ["defend.pop_ms", "int", { min: 0 }], ["defend.blink_ms", "int", { min: 0 }],
  ["defend.hitstop_ms", "int", { min: 0 }], ["defend.shake_px", "num", { min: 0 }], ["defend.shake_ms", "int", { min: 0 }], ["defend.chain_grow", "num", { min: 0 }],
  ["defend.text_px", "num", { gt: 0 }], ["defend.arm_deg", "num", { min: -90, max: 90 }], ["defend.pose_ms", "int", { min: 0 }], ["defend.dust_count", "int", { min: 0 }],
  ["defend.miss_drop_px", "num", { min: 0 }], ["defend.miss_ms", "int", { min: 0 }], ["defend.auto_scale", "num", { gt: 0, max: 1 }],
  ["ring.plate_alpha", "num", { min: 0, max: 1 }],
  // M7-E 반동 · 손가락 안내 (I-32 · H-72)
  ["defend.lift_ms", "int", { min: 0 }], ["defend.recoil_squash", "num", { gt: 0, max: 1 }], ["defend.recoil_ms", "int", { min: 0 }], ["defend.hint_count", "int", { min: 0 }],
  ["targets_x1.toast_ms", "int", { gt: 0 }], // H-76
  // M9 카메라 · 신기록 · 높이 표시 (H-95)
  ["camera.follow_ms", "int", { min: 0 }], ["camera.down_ms", "int", { min: 0 }], ["camera.fast_lock_from", "num", { gt: 0 }], ["camera.far_alpha", "num", { min: 0, max: 1 }],
  ["record.line_alpha", "num", { min: 0, max: 1 }], ["record.text_px", "num", { gt: 0 }], ["record.ms", "int", { gt: 0 }],
  ["height.text_px", "num", { gt: 0 }], ["height.meters_per_unit", "num", { gt: 0 }],
  // M11 탑 연출 (H-98)
  ["tower.height_mult", "num", { min: 1 }], ["tower.draw_w", "num", { gt: 0 }], ["tower.warn_px", "num", { gt: 0 }], ["tower.warn_ms", "int", { gt: 0 }],
  ["tower.peek_ms", "int", { min: 0 }], ["tower.peek_hold_ms", "int", { min: 0 }], ["tower.break_px", "num", { gt: 0 }], ["tower.break_ms", "int", { gt: 0 }],
  ["tower.break_shake_ms", "int", { min: 0 }], ["tower.break_shake_intensity", "num", { min: 0, max: 0.1 }],
  // M12 오프라인 팝업 (I-37)
  ["offline.popup_ms", "int", { min: 0 }], ["offline.count_ms", "int", { min: 0 }], ["offline.pour_ms", "int", { min: 0 }],
  // M10 굴 앞 더미 · 일개미 · [굴] 점 (H-92)
  ["pile.min_px", "num", { gt: 0 }], ["pile.max_px", "num", { gt: 0 }], ["pile.full_at", "int", { min: 1 }], ["worker.load_px", "num", { gt: 0 }],
  ["nest.dot_px", "num", { gt: 0 }], ["nest.dot_pile", "int", { min: 1 }],
  // M8-W 웨이브 연출 (H-88)
  ["wave.warn_px", "num", { gt: 0 }], ["wave.warn_ms", "int", { gt: 0 }], ["wave.chain_px", "num", { gt: 0 }], ["wave.chain_grow", "num", { min: 0 }],
  ["wave.chain_ms", "int", { gt: 0 }], ["wave.vanish_ms", "int", { min: 0 }], ["wave.more_px", "num", { gt: 0 }],
  // M8 층 깨짐 (H-62)
  ["floor_break.drop_ms", "int", { min: 0 }], ["floor_break.camera_ms", "int", { min: 0 }], ["floor_break.camera_intensity", "num", { min: 0, max: 0.1 }], ["floor_break.chunk_count", "int", { min: 0 }],
  // M8-D 층 손맛 (H-85)
  ["floor_break.hitstop_ms", "int", { min: 0 }], ["floor_break.scale_per_floor", "num", { min: 0 }],
  ["floor_break.slab_spread_px", "num", { min: 0 }], ["floor_break.slab_spin_deg", "num", { min: 0, max: 360 }], ["floor_break.slab_fall_ms", "int", { gt: 0 }],
  ["floor_break.squash", "num", { gt: 0, max: 1 }], ["floor_break.squash_ms", "int", { min: 0 }], ["floor_break.bounce_px", "num", { min: 0 }], ["floor_break.bounce_ms", "int", { min: 0 }],
  ["floor_break.dust_count", "int", { min: 0 }], ["floor_break.dust_px", "num", { gt: 0 }],
  ["floor_break.pip_flash_ms", "int", { min: 0 }], ["floor_break.pip_pop_scale", "num", { gt: 0 }],
  ["floor_break.crack_at_pct", "pctDesc"], ["floor_break.crack_lines", "int", { min: 1 }],
];

// ui_strings 필수 키 (view가 읽는 것)
const UI_KEYS = [
  "hud.stage", "hud.hp", "hud.auto_on", "hud.auto_off",
  "challenge.title", "challenge.sub",
  "toast.advance", "toast.retreat", "toast.restart", "toast.challenge", "toast.breakthrough", "toast.menu_wip",
  "menu.upgrade", "menu.equip", "menu.nest", "menu.shop",
  "fx.crumble", "fx.combo", "ant.down", "nest.title", "nest.sub", "nest.back",
  "hud.debris", "upgrade.title", "upgrade.level", "upgrade.max", "upgrade.short", "upgrade.close", "upgrade.reset", "upgrade.reset_confirm",
  "upgrade.fx.attack_power", "upgrade.fx.attack_speed", "upgrade.fx.jump_power", "upgrade.fx.move_speed",
  "hud.speed",
  "fx.perfect", "fx.timing_ok", "fx.timing_perfect", "fx.timing_good", "fx.timing_early", "fx.timing_hint", "fx.timing_alert",
  "upgrade.now.attack_power", "upgrade.now.attack_speed", "upgrade.now.jump_power", "upgrade.now.move_speed",
  // M7-E (H-66 · I-28)
  "fx.defend_target", "fx.defend_hold", "fx.defend_miss", "fx.chain_count",
  "upgrade.fx.max_hp", "upgrade.fx.push_power", "upgrade.fx.auto_defend", "upgrade.now.max_hp", "upgrade.now.push_power", "upgrade.now.auto_defend",
  "fx.defend_tap", "hud.targets_x1", "toast.targets_x1",
  "fx.wave_warn", "fx.wave_chain", "fx.wave_more", // M8-W (H-88)
  "nest.workers_title", "nest.pile", "nest.workers", // M10 (H-92)
  "hud.height", "fx.record", "fx.record_bonus", "hud.record", // M9 (H-95)
  "fx.tower_warn", "fx.tower_break", "fx.tower_bonus", // M11 (H-98)
  "offline.title", "offline.body", "offline.claim", "offline.capped", // M12 (I-37)
  "upgrade.fx.worker_count", "upgrade.fx.worker_speed", "upgrade.fx.worker_yield", "upgrade.now.worker_count", "upgrade.now.worker_speed", "upgrade.now.worker_yield",
];

// 강화 (M4 — I-12 · H-17). stat은 코드가 아는 것만 — 4종 = 각 1행 필수 · M7-E 3종 = 있으면 1행 (H-67 · I-28)
const UPGRADE_STATS_REQUIRED = ["attack_power", "attack_speed", "jump_power", "move_speed"];
const UPGRADE_STATS = [...UPGRADE_STATS_REQUIRED, "max_hp", "push_power", "auto_defend", "worker_count", "worker_speed", "worker_yield"]; // M10 일개미 (H-92)
// 고정 +값 stat (per_level_add > 0 · per_level_pct 0) — 나머지는 % (per_level_pct > 0 · per_level_add 0)
const UPGRADE_ADD_STATS = ["max_hp", "auto_defend", "worker_count"]; // M10 일개미 숫자 = +마리 (H-92)
/** C# int 상한 (Unity 이식 — 비용이 넘치면 안 됨) */
const INT32_MAX = 2147483647;
/** 정수 반복 비용 (src/core/economy.ts와 같은 식): Lv 0 → 1 = base, 다음 = floor(이전 × growth / 100) */
export function upgradeCost(row, lv) {
  let c = row.cost_base;
  for (let i = 0; i < lv; i++) c = Math.floor((c * row.cost_growth_pct) / 100);
  return c;
}

const get = (obj, dotted) => dotted.split(".").reduce((o, k) => (isPlainObject(o) ? o[k] : undefined), obj);

function checkRange(where, v, o, errors) {
  if (o.gt !== undefined && !(v > o.gt)) errors.push(`${where}: ${o.gt}보다 커야 함 (${v})`);
  if (o.min !== undefined && !(v >= o.min)) errors.push(`${where}: ${o.min} 이상이어야 함 (${v})`);
  if (o.max !== undefined && !(v <= o.max)) errors.push(`${where}: ${o.max} 이하여야 함 (${v})`);
}

function checkValue(where, v, kind, o = {}, errors) {
  if (v === undefined) return errors.push(`${where}: 없음`);
  switch (kind) {
    case "int": if (!Number.isInteger(v)) return errors.push(`${where}: 정수여야 함 (${JSON.stringify(v)})`); return checkRange(where, v, o, errors);
    case "num": if (!isNum(v)) return errors.push(`${where}: 숫자여야 함 (${JSON.stringify(v)})`); return checkRange(where, v, o, errors);
    case "levels":
      // M3-E 배속 단계: 1개 이상 · 모두 > 0 · 오름차순 · 첫 값 = 1 (기본 ×1)
      if (!Array.isArray(v) || v.length === 0 || !v.every(isNum)) return errors.push(`${where}: 숫자 1개 이상 (쉼표)`);
      if (v[0] !== 1) errors.push(`${where}: 첫 값 = 1 (기본 ×1) (${v[0]})`);
      if (v.some((x, i) => x <= 0 || (i > 0 && x <= v[i - 1]))) errors.push(`${where}: 0보다 크고 오름차순 (${v.join(",")})`);
      return;
    case "pctDesc":
      // M8-D 층 금 단계: 정수 1개 이상 · 1 ~ 99 · 내림차순 (50,25 = 50% 이하 1단계 · 25% 이하 2단계)
      if (!Array.isArray(v) || v.length === 0 || !v.every(Number.isInteger)) return errors.push(`${where}: 정수 1개 이상 (쉼표)`);
      if (v.some((x, i) => x < 1 || x > 99 || (i > 0 && x >= v[i - 1]))) errors.push(`${where}: 1 ~ 99 · 내림차순 (${v.join(",")})`);
      return;
    case "bool": if (typeof v !== "boolean") errors.push(`${where}: TRUE/FALSE여야 함 (${JSON.stringify(v)})`); return;
    case "str":
      if (typeof v !== "string" || v === "") return errors.push(`${where}: 빈 문자열 불가`);
      if (o.oneOf && !o.oneOf.includes(v)) errors.push(`${where}: ${o.oneOf.join(" / ")} 중 하나 (${v})`);
      return;
    case "int4":
      if (!Array.isArray(v) || v.length !== 4) return errors.push(`${where}: 정확히 4개 (팔 1~4 슬롯)`);
      v.forEach((x, i) => (Number.isInteger(x) ? checkRange(`${where}[${i}]`, x, o, errors) : errors.push(`${where}[${i}]: 정수여야 함`)));
      return;
  }
}

function walkKeys(obj, where, errors, leaf) {
  for (const [k, v] of Object.entries(obj)) {
    const p = where ? `${where}.${k}` : k;
    if (!KEY_PART.test(k)) errors.push(`${p}: 키 형식 (영문 소문자 · 숫자 · _)`);
    if (isPlainObject(v)) walkKeys(v, p, errors, leaf);
    else leaf?.(p, v);
  }
}

/** data = { 파일 이름(확장자 없이): 내용 } → 오류 목록 (빈 배열 = 통과) */
export function validateAll(data) {
  const errors = [];
  for (const name of REQUIRED) if (!(name in data)) errors.push(`${name}.json: 없음`);
  // 깨진 글자 (엑셀 밖에서 저장할 때 U+FFFD로 깨지는 경우 — 잼병 원정대에서 실제로 있었음)
  for (const [name, obj] of Object.entries(data)) {
    if (JSON.stringify(obj).includes("�")) errors.push(`${name}.json: 깨진 글자(U+FFFD)가 있음 — 시트 저장 방식을 확인`);
  }

  // building_art (M6 — H-42) — art_id PK · buildings.art_id가 가리킴
  const artIds = new Set();
  if ("building_art" in data) {
    const rows = data.building_art;
    if (!Array.isArray(rows)) errors.push("building_art: 표여야 함");
    else rows.forEach((r, i) => {
      const w = `building_art[${i}]`;
      if (typeof r.art_id !== "string" || !ID.test(r.art_id)) errors.push(`${w}.art_id: 영문 소문자 · 숫자 · _ (${JSON.stringify(r.art_id)})`);
      else if (artIds.has(r.art_id)) errors.push(`${w}.art_id: PK 중복 (${r.art_id})`);
      else artIds.add(r.art_id);
      if (typeof r.file !== "string" || !/^building_[a-z0-9_]+\.png$/.test(r.file)) errors.push(`${w}.file: building_<이름>.png (${JSON.stringify(r.file)})`);
      checkValue(`${w}.pivot_y`, r.pivot_y, "num", { gt: 0, max: 1 }, errors);
      checkValue(`${w}.draw_w`, r.draw_w, "num", { gt: 0, max: 2 }, errors);
      if (r.tint !== null && !HEX.test(String(r.tint))) errors.push(`${w}.tint: 비우거나 #rrggbb (${JSON.stringify(r.tint)})`);
      if (r.debris_file !== null && !/^debris_[a-z0-9_]+\.png$/.test(String(r.debris_file))) errors.push(`${w}.debris_file: 비우거나 debris_<이름>.png (${JSON.stringify(r.debris_file)})`);
      // M8 자르기 · 쌓기 (H-62)
      checkValue(`${w}.cut_roof_ratio`, r.cut_roof_ratio, "num", { gt: 0, max: 0.9 }, errors);
      const fl = ["floor_base_file", "floor_mid_file", "floor_roof_file"];
      for (const k of fl) if (r[k] !== null && r[k] !== undefined && !/^[a-z0-9_]+_floor_[a-z0-9_]+\.png$/.test(String(r[k]))) errors.push(`${w}.${k}: 비우거나 <이름>_floor_<층>.png (${JSON.stringify(r[k])})`);
      const filled = fl.filter((k) => typeof r[k] === "string").length;
      if (filled !== 0 && filled !== 3) errors.push(`${w}: 쌓기 파일 3칸은 다 채우거나 다 비움 (지금 ${filled}칸)`);
      // M8-D 층 깨짐 파편 (H-85) — 빈칸 = debris_file
      if (r.floor_debris_file !== null && r.floor_debris_file !== undefined && !/^debris_[a-z0-9_]+\.png$/.test(String(r.floor_debris_file))) errors.push(`${w}.floor_debris_file: 비우거나 debris_<이름>.png (${JSON.stringify(r.floor_debris_file)})`);
    });
  }

  // buildings — building_id PK
  const ids = new Set();
  if ("buildings" in data) {
    const rows = data.buildings;
    if (!Array.isArray(rows) || rows.length === 0) errors.push("buildings: 1행 이상 필요");
    else rows.forEach((r, i) => {
      const w = `buildings[${i}]`;
      if (typeof r.building_id !== "string" || r.building_id === "") errors.push(`${w}.building_id: 빈 문자열 불가`);
      else if (ids.has(r.building_id)) errors.push(`${w}.building_id: PK 중복 (${r.building_id})`);
      else ids.add(r.building_id);
      checkValue(`${w}.name`, r.name, "str", {}, errors);
      checkValue(`${w}.hp`, r.hp, "int", { gt: 0 }, errors);
      checkValue(`${w}.fall_speed`, r.fall_speed, "num", { gt: 0 }, errors);
      checkValue(`${w}.weight`, r.weight, "num", { gt: 0 }, errors);
      checkValue(`${w}.debris_reward`, r.debris_reward, "int", { min: 0 }, errors);
      checkValue(`${w}.is_boss`, r.is_boss, "bool", {}, errors);
      if (!("art_id" in r)) errors.push(`${w}.art_id: 칸 없음 (빈칸 = 도형)`);
      else if (r.art_id !== null && !artIds.has(r.art_id)) errors.push(`${w}.art_id: building_art에 없음 (FK ${JSON.stringify(r.art_id)}) — 빈칸 = 도형`);
    });
  }

  // stages — stage PK (1부터 빈칸 없이) · building_id FK
  if ("stages" in data) {
    const rows = data.stages;
    if (!Array.isArray(rows) || rows.length === 0) errors.push("stages: 1행 이상 필요");
    else rows.forEach((r, i) => {
      const w = `stages[${i}]`;
      if (r.stage !== i + 1) errors.push(`${w}.stage: ${i + 1}이어야 함 (1부터 빈칸 없이, 지금 ${JSON.stringify(r.stage)})`);
      if (!ids.has(r.building_id)) errors.push(`${w}.building_id: buildings에 없음 (FK ${JSON.stringify(r.building_id)})`);
      checkValue(`${w}.buildings_to_clear`, r.buildings_to_clear, "int", { min: 1 }, errors);
      // M8-W 웨이브 (H-88) — 빈칸 = 끔 (1채 · gap 0 · 쉼 = spawn_delay_s)
      const opt = (k, kind, o) => r[k] !== null && r[k] !== undefined && checkValue(`${w}.${k}`, r[k], kind, o, errors);
      opt("wave_min", "int", { min: 1 });
      opt("wave_max", "int", { min: 1 });
      if (Number.isInteger(r.wave_min) && Number.isInteger(r.wave_max) && r.wave_max < r.wave_min) errors.push(`${w}.wave_max: wave_min 이상이어야 함 (${r.wave_min} · ${r.wave_max})`);
      if ((r.wave_max ?? null) !== null && (r.wave_min ?? null) === null) errors.push(`${w}.wave_min: wave_max가 있으면 채움`);
      opt("wave_gap", "num", { min: 0 });
      opt("wave_rest_s", "num", { min: 0 });
      // M12 오프라인 (I-37) — 분당 잔해 ≥ 0 · 빈칸 = 0 · 채운 값끼리 스테이지가 올라가면 줄지 않음 (Q3)
      opt("offline_per_min", "int", { min: 0 });
    });
    if (Array.isArray(rows)) {
      let prev = null;
      rows.forEach((r, i) => {
        const v = r.offline_per_min;
        if (!Number.isInteger(v)) return;
        if (prev !== null && v < prev) errors.push(`stages[${i}].offline_per_min: 앞 스테이지 (${prev})보다 작으면 안 됨 (줄지 않게 — Q3)`);
        prev = v;
      });
    }
  }

  // stage_pool (M8 — I-25 · H-62) — stage FK · building_id FK · 비중 ≥ 1 · 층수 1 ~ 6 · 스테이지마다 1행 이상 · 같은 (stage, building) 한 번
  if ("stage_pool" in data) {
    const rows = data.stage_pool;
    const stageNos = new Set(Array.isArray(data.stages) ? data.stages.map((r) => r.stage) : []);
    if (!Array.isArray(rows)) errors.push("stage_pool: 표여야 함");
    else {
      const seen = new Set(), has = new Set();
      rows.forEach((r, i) => {
        const w = `stage_pool[${i}]`;
        if (!stageNos.has(r.stage)) errors.push(`${w}.stage: stages에 없음 (FK ${JSON.stringify(r.stage)})`);
        if (!ids.has(r.building_id)) errors.push(`${w}.building_id: buildings에 없음 (FK ${JSON.stringify(r.building_id)})`);
        const key = `${r.stage}/${r.building_id}`;
        if (seen.has(key)) errors.push(`${w}: 같은 스테이지 · 건물이 두 번 (${key})`);
        seen.add(key);
        has.add(r.stage);
        checkValue(`${w}.weight`, r.weight, "int", { min: 1 }, errors);
        checkValue(`${w}.floors_min`, r.floors_min, "int", { min: 1, max: 6 }, errors);
        checkValue(`${w}.floors_max`, r.floors_max, "int", { min: 1, max: 6 }, errors);
        if (Number.isInteger(r.floors_min) && Number.isInteger(r.floors_max) && r.floors_min > r.floors_max) errors.push(`${w}: floors_min ≤ floors_max여야 함`);
      });
      for (const st of stageNos) if (!has.has(st)) errors.push(`stage_pool: 스테이지 ${st} 행 없음 (스테이지마다 1행 이상)`);
    }
  }

  // game_config
  if ("game_config" in data) {
    const c = data.game_config;
    if (!isPlainObject(c)) errors.push("game_config.json: 객체(키-값)여야 함");
    else {
      walkKeys(c, "game_config", errors);
      for (const [key, kind, o] of CONFIG_KEYS) checkValue(`game_config.${key}`, get(c, key), kind, o, errors);
      // M9 (H-95) 카메라 기준선 · 신기록 칸 — 빈칸 = 끔
      const fl = get(c, "battle.camera.follow_line");
      if (fl !== null && fl !== undefined) checkValue("game_config.battle.camera.follow_line", fl, "num", { gt: 0, max: 1 }, errors);
      const ms = get(c, "battle.record.min_step");
      if (ms !== null && ms !== undefined) checkValue("game_config.battle.record.min_step", ms, "num", { gt: 0 }, errors);
      // M11 탑 (H-98) — 클리어 N번마다 · 빈칸 = 끔
      const te = get(c, "battle.tower.every_clears");
      if (te !== null && te !== undefined) checkValue("game_config.battle.tower.every_clears", te, "int", { min: 1 }, errors);
      // M12 오프라인 (I-37) — 최대 시간 빈칸 = 끔 · 1 ~ 48시간
      const om = get(c, "economy.offline.max_hours");
      if (om !== null && om !== undefined) checkValue("game_config.economy.offline.max_hours", om, "int", { min: 1, max: 48 }, errors);
      // M10 굴 앞 더미 (H-92) — workers · carry_cap · trip_s 3칸 다 채우거나 다 비움 (빈칸 = 지금 운반 길)
      const pk = ["workers", "carry_cap", "trip_s"].map((k) => get(c, `economy.${k}`) ?? null);
      const filled = pk.filter((v) => v !== null).length;
      if (filled !== 0 && filled !== 3) errors.push(`game_config.economy: workers · carry_cap · trip_s는 다 채우거나 다 비움 (지금 ${filled}칸)`);
      if (filled === 3) {
        checkValue("game_config.economy.workers", pk[0], "int", { min: 1 }, errors);
        checkValue("game_config.economy.carry_cap", pk[1], "int", { min: 1 }, errors);
        checkValue("game_config.economy.trip_s", pk[2], "num", { gt: 0 }, errors);
      }
      const tg = get(c, "battle.targets");
      const tm = get(c, "battle.strong_timing");
      if (tm && isNum(tm.perfect_s) && isNum(tm.good_s) && tm.perfect_s > tm.good_s) errors.push(`game_config.battle.strong_timing: perfect_s (${tm.perfect_s}) ≤ good_s (${tm.good_s})여야 함`);
      if (tg && Number.isInteger(tg.count_min) && Number.isInteger(tg.count_max) && tg.count_min > tg.count_max) errors.push(`game_config.battle.targets: count_min (${tg.count_min}) ≤ count_max (${tg.count_max})여야 함`);
      const sum = ["hud_ratio", "battle_ratio", "strip_ratio"].reduce((s, k) => s + Number(get(c, `layout.${k}`)), 0);
      if (Number.isFinite(sum) && Math.abs(sum - 1) > 1e-6) errors.push(`game_config.layout: hud + battle + strip 비율 합이 1이어야 함 (${sum})`);
    }
  }

  // fx_config
  if ("fx_config" in data) {
    const f = data.fx_config;
    if (!isPlainObject(f)) errors.push("fx_config.json: 객체(키-값)여야 함");
    else {
      walkKeys(f, "fx_config", errors);
      for (const [key, kind, o] of FX_KEYS) checkValue(`fx_config.${key}`, get(f, key), kind, o, errors);
      const st = f.motion?.strike;
      if (st && isNum(st.pull_ratio) && isNum(st.thrust_ratio) && st.pull_ratio + st.thrust_ratio > 1 + 1e-9)
        errors.push(`fx_config.motion.strike: pull_ratio + thrust_ratio ≤ 1이어야 함 (나머지 = 복귀, 지금 ${st.pull_ratio + st.thrust_ratio})`);
      // M8-D (H-85) 가장 센 층 깨짐 (지붕 바로 아래층 · stage_pool 최대 층수) < 파괴 — 흔들림 · 히트스톱
      const fb = f.floor_break;
      const pool = Array.isArray(data.stage_pool) ? data.stage_pool : [];
      const maxFloors = pool.reduce((m, r) => (Number.isInteger(r.floors_max) ? Math.max(m, r.floors_max) : m), 1);
      if (fb && maxFloors >= 2 && [fb.scale_per_floor, fb.camera_intensity, fb.hitstop_ms, f.camera?.final_intensity, f.hitstop?.final_ms].every(isNum)) {
        const mult = 1 + fb.scale_per_floor * (maxFloors - 2);
        if (!(fb.camera_intensity * mult < f.camera.final_intensity)) errors.push(`fx_config.floor_break: 가장 센 층 (${maxFloors - 1}층) 흔들림 ${+(fb.camera_intensity * mult).toFixed(4)} < 파괴 camera.final_intensity ${f.camera.final_intensity}이어야 함`);
        if (!(fb.hitstop_ms * mult < f.hitstop.final_ms)) errors.push(`fx_config.floor_break: 가장 센 층 (${maxFloors - 1}층) 히트스톱 ${Math.round(fb.hitstop_ms * mult)} < 마지막 일격 hitstop.final_ms ${f.hitstop.final_ms}이어야 함`);
      }
    }
  }

  // ── M3 아트 (view만 읽음) ──
  const ratio = (w, k, v, errors) => checkValue(`${w}.${k}`, v, "num", { min: 0, max: 1 }, errors);
  if ("art_config" in data) {
    const a = data.art_config;
    if (!isPlainObject(a)) errors.push("art_config.json: 객체(키-값)여야 함");
    else {
      checkValue("art_config.skin_id", a.skin_id, "str", {}, errors);
      checkValue("art_config.enabled", a.enabled, "bool", {}, errors);
      for (const k of ["draw_scale", "draw_scale_max", "weapon_scale", "weapon_scale_max"]) checkValue(`art_config.${k}`, a[k], "num", { gt: 0 }, errors);
      checkValue("art_config.hit_face_ms", a.hit_face_ms, "int", { min: 0 }, errors);
      checkValue("art_config.head_scale", a.head_scale, "num", { gt: 0 }, errors);
      if (!("impact_file" in a)) errors.push("art_config.impact_file: 없음 (비우면 도형 별)");
      else if (a.impact_file !== null && !/^[a-z0-9_]+\.png$/.test(a.impact_file)) errors.push(`art_config.impact_file: 비우거나 영문 소문자 · 숫자 · _ .png (${JSON.stringify(a.impact_file)})`);
      // M6 건물 · 배경 · 파괴 이펙트 (H-42)
      checkValue("art_config.env_enabled", a.env_enabled, "bool", {}, errors);
      for (const k of ["sky_file", "strip_file", "ring_file", "dust_file", "debris_file"]) {
        if (!(k in a)) errors.push(`art_config.${k}: 없음 (비우면 도형)`);
        else if (a[k] !== null && !/^[a-z0-9_]+\.png$/.test(a[k])) errors.push(`art_config.${k}: 비우거나 영문 소문자 · 숫자 · _ .png (${JSON.stringify(a[k])})`);
      }
      // M7-E 받쳐! 과녁 그림 (H-72 · 아트 #96) — 없거나 비우면 도형 · 파일이 art/game에 없으면 경고만 (게임용 사본은 아트 PR로 따로)
      for (const k of ["defend_target_file", "defend_ring_file", "defend_hit_file"])
        if (a[k] !== undefined && a[k] !== null && !/^[a-z0-9_]+\.png$/.test(a[k])) errors.push(`art_config.${k}: 비우거나 영문 소문자 · 숫자 · _ .png (${JSON.stringify(a[k])})`);
      checkValue("art_config.strip_ground_ratio", a.strip_ground_ratio, "num", { min: 0, max: 0.9 }, errors);
      checkValue("art_config.strip_burrow_x", a.strip_burrow_x, "num", { gt: 0, max: 1 }, errors);
      if (a.strip_popup_y !== undefined && a.strip_popup_y !== null) checkValue("art_config.strip_popup_y", a.strip_popup_y, "num", { min: 0, max: 1 }, errors); // H-49 (비우면 일개미 줄 높이)
      if (a.draw_scale > a.draw_scale_max) errors.push("art_config.draw_scale: draw_scale_max 이하여야 함");
      if (a.weapon_scale > a.weapon_scale_max) errors.push("art_config.weapon_scale: weapon_scale_max 이하여야 함");
    }
  }
  const partKeys = new Set();
  if ("ant_parts" in data) {
    const rows = data.ant_parts;
    if (!Array.isArray(rows)) errors.push("ant_parts: 표여야 함");
    else rows.forEach((r, i) => {
      const w = `ant_parts[${i}]`;
      if (typeof r.skin_id !== "string" || !ID.test(r.skin_id)) errors.push(`${w}.skin_id: 영문 소문자 · 숫자 · _`);
      if (!ART_PARTS.includes(r.part_id)) errors.push(`${w}.part_id: ${ART_PARTS.join(" · ")} 중 하나 (${JSON.stringify(r.part_id)})`);
      const key = `${r.skin_id}/${r.part_id}`;
      if (partKeys.has(key)) errors.push(`${w}: PK 중복 (${key})`);
      partKeys.add(key);
      if (r.file !== `ant_${r.skin_id}_${r.part_id}.png`) errors.push(`${w}.file: ant_${r.skin_id}_${r.part_id}.png 여야 함 (${r.file})`);
      ratio(w, "pivot_x", r.pivot_x, errors); ratio(w, "pivot_y", r.pivot_y, errors);
      if (r.part_id === "arm") { ratio(w, "socket_x", r.socket_x, errors); ratio(w, "socket_y", r.socket_y, errors); }
      checkValue(`${w}.draw_h`, r.draw_h, "num", { gt: 0 }, errors);
    });
    const skin = isPlainObject(data.art_config) ? data.art_config.skin_id : undefined;
    for (const p of ART_PARTS) if (skin && !partKeys.has(`${skin}/${p}`)) errors.push(`ant_parts: 스킨 ${skin}의 ${p} 없음`);
  }
  if ("ant_mounts" in data) {
    const rows = data.ant_mounts;
    const ids = new Set();
    if (!Array.isArray(rows)) errors.push("ant_mounts: 표여야 함");
    else rows.forEach((r, i) => {
      const w = `ant_mounts[${i}]`;
      if (!ART_MOUNTS.includes(r.mount_id)) errors.push(`${w}.mount_id: ${ART_MOUNTS.join(" · ")} 중 하나`);
      if (ids.has(r.mount_id)) errors.push(`${w}.mount_id: PK 중복 (${r.mount_id})`);
      ids.add(r.mount_id);
      if (!ART_PARTS.includes(r.part_id)) errors.push(`${w}.part_id: ant_parts에 없음 (FK ${JSON.stringify(r.part_id)})`);
      checkValue(`${w}.anchor_x`, r.anchor_x, "num", { min: -1, max: 1 }, errors);
      checkValue(`${w}.anchor_y`, r.anchor_y, "num", { min: 0, max: 1.5 }, errors);
      checkValue(`${w}.angle_deg`, r.angle_deg, "num", { min: -180, max: 180 }, errors);
      checkValue(`${w}.layer`, r.layer, "int", {}, errors);
      checkValue(`${w}.mirror`, r.mirror, "bool", {}, errors);
    });
    for (const m of ART_MOUNTS) if (Array.isArray(rows) && !ids.has(m)) errors.push(`ant_mounts: ${m} 없음`);
  }
  const weaponIds = new Set();
  if ("weapons" in data) {
    const rows = data.weapons;
    if (!Array.isArray(rows)) errors.push("weapons: 표여야 함");
    else rows.forEach((r, i) => {
      const w = `weapons[${i}]`;
      if (typeof r.weapon_id !== "string" || !ID.test(r.weapon_id)) errors.push(`${w}.weapon_id: 영문 소문자 · 숫자 · _ (${JSON.stringify(r.weapon_id)})`);
      else if (weaponIds.has(r.weapon_id)) errors.push(`${w}.weapon_id: PK 중복 (${r.weapon_id})`);
      weaponIds.add(r.weapon_id);
      checkValue(`${w}.name`, r.name, "str", {}, errors);
      if (r.file !== `weapon_${r.weapon_id}.png`) errors.push(`${w}.file: weapon_${r.weapon_id}.png 여야 함 (${r.file})`);
      ratio(w, "grip_x", r.grip_x, errors); ratio(w, "grip_y", r.grip_y, errors);
      checkValue(`${w}.scale`, r.scale, "num", { gt: 0 }, errors);
      checkValue(`${w}.angle_deg`, r.angle_deg, "num", { min: -180, max: 180 }, errors);
    });
  }
  if ("ant_loadout" in data) {
    const rows = data.ant_loadout;
    if (!Array.isArray(rows) || rows.length !== 4) errors.push("ant_loadout: 정확히 4행 (팔 슬롯 1 ~ 4)");
    else rows.forEach((r, i) => {
      if (r.slot !== i + 1) errors.push(`ant_loadout[${i}].slot: ${i + 1}이어야 함`);
      if (r.weapon_id !== null && !weaponIds.has(r.weapon_id)) errors.push(`ant_loadout[${i}].weapon_id: weapons에 없음 (FK ${JSON.stringify(r.weapon_id)}) — 빈칸 = 맨주먹`);
    });
  }

  // upgrades (M4)
  if ("upgrades" in data) {
    const rows = data.upgrades;
    if (!Array.isArray(rows)) errors.push("upgrades: 표여야 함");
    else {
      const ids = new Set(), stats = new Set(), sorts = new Set();
      rows.forEach((r, i) => {
        const w = `upgrades[${i}]`;
        if (typeof r.upgrade_id !== "string" || !ID.test(r.upgrade_id)) errors.push(`${w}.upgrade_id: 영문 소문자 · 숫자 · _ (${JSON.stringify(r.upgrade_id)})`);
        else if (ids.has(r.upgrade_id)) errors.push(`${w}.upgrade_id: PK 중복 (${r.upgrade_id})`);
        ids.add(r.upgrade_id);
        checkValue(`${w}.name`, r.name, "str", {}, errors);
        if (!UPGRADE_STATS.includes(r.stat)) errors.push(`${w}.stat: ${UPGRADE_STATS.join(" · ")} 중 하나 (${JSON.stringify(r.stat)})`);
        else if (stats.has(r.stat)) errors.push(`${w}.stat: ${r.stat}이 두 번 (stat마다 1행)`);
        stats.add(r.stat);
        const add = r.per_level_add ?? 0; // 칸이 없던 옛 시트 = 0
        if (UPGRADE_ADD_STATS.includes(r.stat)) {
          checkValue(`${w}.per_level_add`, add, "int", { gt: 0 }, errors);
          checkValue(`${w}.per_level_pct`, r.per_level_pct, "int", { min: 0, max: 0 }, errors);
        } else {
          checkValue(`${w}.per_level_pct`, r.per_level_pct, "int", { gt: 0 }, errors);
          checkValue(`${w}.per_level_add`, add, "int", { min: 0, max: 0 }, errors);
        }
        checkValue(`${w}.max_level`, r.max_level, "int", { min: 1 }, errors);
        checkValue(`${w}.cost_base`, r.cost_base, "int", { min: 1 }, errors);
        checkValue(`${w}.cost_growth_pct`, r.cost_growth_pct, "int", { min: 100 }, errors);
        checkValue(`${w}.sort`, r.sort, "int", {}, errors);
        if (sorts.has(r.sort)) errors.push(`${w}.sort: 중복 (${r.sort})`);
        sorts.add(r.sort);
        if ([r.max_level, r.cost_base, r.cost_growth_pct].every(Number.isInteger) && r.max_level >= 1 && upgradeCost(r, r.max_level - 1) > INT32_MAX)
          errors.push(`${w}: 마지막 Lv 비용이 C# int 상한을 넘음 (${upgradeCost(r, r.max_level - 1)})`);
      });
      for (const st of UPGRADE_STATS_REQUIRED) if (!stats.has(st)) errors.push(`upgrades: stat ${st} 행 없음`);
      // 강화 끝까지 올렸을 때 판정이 깨지지 않는지 (game_config와 함께)
      const c = data.game_config, b = isPlainObject(c) ? c.battle : null;
      const maxPct = (st) => { const r = rows.find((x) => x.stat === st); return r && Number.isInteger(r.per_level_pct) && Number.isInteger(r.max_level) ? 100 + r.per_level_pct * r.max_level : null; };
      if (isPlainObject(b)) {
        const jp = maxPct("jump_power");
        const top = jp && isNum(b.jump?.height_ratio) && isNum(b.strong_jump?.height_mult) && isNum(b.ant?.height_ratio) ? (b.jump.height_ratio * jp / 100) * b.strong_jump.height_mult + b.ant.height_ratio : null;
        if (top !== null && top > 1 + 1e-9) errors.push(`upgrades jump_power: 최대 Lv 강점프 최고점 + 개미 키 = ${top.toFixed(3)} — 전투 구역 맨 위(1.0)를 넘음`);
        const sp = maxPct("attack_speed");
        const iv = sp && isNum(b.strike_interval_s) ? (b.strike_interval_s * 100) / sp : null;
        if (iv !== null && isNum(b.strike_interval_min_s) && iv < b.strike_interval_min_s - 1e-9) errors.push(`upgrades attack_speed: 최대 Lv 타격 간격 ${iv.toFixed(3)}초 < 하한 battle.strike_interval_min_s ${b.strike_interval_min_s}`);
        // M7-E: 자동 받치기 % 최대 Lv ≤ 100 · 받치기 강화는 battle.defend가 있어야 함
        const ad = rows.find((x) => x.stat === "auto_defend");
        if (ad && Number.isInteger(ad.per_level_add) && Number.isInteger(ad.max_level) && isNum(b.defend?.auto_pct) && b.defend.auto_pct + ad.per_level_add * ad.max_level > 100)
          errors.push(`upgrades auto_defend: 최대 Lv 자동 받치기 ${b.defend.auto_pct + ad.per_level_add * ad.max_level}% > 100`);
      }
    }
  }
  if (isPlainObject(data.game_config?.battle) && isNum(data.game_config.battle.strike_interval_min_s) && isNum(data.game_config.battle.strike_interval_s) && data.game_config.battle.strike_interval_min_s > data.game_config.battle.strike_interval_s)
    errors.push("game_config.battle.strike_interval_min_s: strike_interval_s 이하여야 함");
  // M7-E: 받치기 과녁은 건물 밑면 아래 (아래 절반) → 탭 길 state가 있어야 닿음 (H-69)
  if (data.game_config?.battle?.targets?.action === "defend" && data.game_config.battle.targets.tap_route !== "state")
    errors.push("game_config.battle.targets.tap_route: action defend면 state여야 함 (받치기 과녁 = 아래 절반 — H-69)");

  // ui_strings
  if ("ui_strings" in data) {
    const u = data.ui_strings;
    if (!isPlainObject(u)) errors.push("ui_strings.json: 객체(키-값)여야 함");
    else {
      walkKeys(u, "ui_strings", errors, (p, v) => { if (typeof v !== "string") errors.push(`${p}: 문구는 문자열이어야 함`); });
      for (const key of UI_KEYS) if (typeof get(u, key) !== "string") errors.push(`ui_strings.${key}: 없음`);
    }
  }
  return errors;
}

/**
 * 시트에 적힌 그림 파일이 art/game (하위 폴더 어디든 — 파일 이름으로 찾음)에 있는지 (H-12 Q6 · M6).
 * art/game 폴더가 없으면 경고만 (아트 납품 전 — 게임은 도형으로 그림), 폴더가 있는데 그 파일만 없으면 오류.
 */
export function artFileIssues(data, root = "art/game") {
  const out = { errors: [], warnings: [] };
  const a = data.art_config ?? {};
  const need = [
    ...(Array.isArray(data.ant_parts) ? data.ant_parts.map((r) => r.file) : []),
    ...(Array.isArray(data.weapons) ? data.weapons.map((r) => r.file) : []),
    ...["impact_file", "sky_file", "strip_file", "ring_file", "dust_file", "debris_file"].filter((k) => typeof a[k] === "string").map((k) => a[k]),
    ...(Array.isArray(data.building_art) ? data.building_art.flatMap((r) => [r.file, r.debris_file, r.floor_base_file, r.floor_mid_file, r.floor_roof_file, r.floor_debris_file].filter((f) => typeof f === "string")) : []),
  ];
  if (!fs.existsSync(root)) {
    if (need.length) out.warnings.push(`${root} 폴더 없음 — 그림 ${need.length}개는 아트 납품 뒤 (그때까지 게임은 도형으로 그림)`);
    return out;
  }
  // 게임은 파일 이름만으로 찾음 (src/view/artFiles.ts) → 하위 폴더 어디든 · 같은 이름이 둘이면 오류
  const where = new Map();
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith(".png")) where.set(e.name, [...(where.get(e.name) ?? []), p]);
    }
  };
  walk(root);
  for (const [name, list] of where) if (list.length > 1) out.errors.push(`${root}: 같은 파일 이름 ${name}이 ${list.length}곳 (${list.join(" · ")}) — 게임은 이름으로만 찾음`);
  for (const file of new Set(need)) if (!where.has(file)) out.errors.push(`${root}/**/${file}: 파일 없음 (시트에는 있음)`);
  // M7-E 받쳐! 과녁 그림 = 아트 PR로 따로 옴 → 없으면 경고만 (게임은 도형으로 그림)
  for (const k of ["defend_target_file", "defend_ring_file", "defend_hit_file"])
    if (typeof a[k] === "string" && !where.has(a[k])) out.warnings.push(`${root}/**/${a[k]}: 아직 없음 (art_config.${k}) — 그림 PR 전까지 도형`);
  return out;
}

export function readDataDir(dir = "src/data") {
  const data = {};
  if (!fs.existsSync(dir)) return data;
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
    data[path.basename(f, ".json")] = JSON.parse(fs.readFileSync(path.join(dir, f), "utf-8"));
  }
  return data;
}

// 직접 실행: src/data/*.json 검증만
if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const dir = process.argv[2] || "src/data";
  const data = readDataDir(dir);
  const art = artFileIssues(data);
  for (const w of art.warnings) console.warn(" ⚠ " + w);
  const errors = [...validateAll(data), ...art.errors];
  if (errors.length) {
    console.error(`검증 실패 ${errors.length}건`);
    errors.forEach((e) => console.error(" - " + e));
    process.exit(1);
  }
  console.log(`검증 통과 (${dir})`);
}
