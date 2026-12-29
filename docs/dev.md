# 와르르 개미 — 개발 기준 문서 (단일 기준)

> 문서 버전: v0.42 (2026-12-29) — **M12 C 켬 (I-37 · Q1 ~ Q5)**: max_hours 8 · offline_per_min 345 · 520 · 520 · 520 · 724 · 925 · 925 · 2700 (measure --offline · 줄지 않게) · 측정 (8시간 = 자동 1시간 4.0배 · 일개미 1.6배 · 남은 더미 0초) · 팝업 동안 전투 멈춤
> v0.41 (2026-12-29) — **M12 오프라인 보상 키 (꺼진 채 — I-37 · 대표 Q1 ~ Q5 추천대로)**: economy.offline.max_hours (빈칸) · min_away_s 60 · rate_pct 50 · carry_on TRUE · stages.offline_per_min (빈칸) · fx offline.* · 문구 4 · 오프라인 규칙 · 이벤트 offline · 세이브 saved_at · 연출 · 완료 조건
> v0.40 (2026-12-18) — **M11 C 켬 (H-98 · H-99)**: every_clears 3 · **낙하 65%** (H-99 — 시작값 70%는 가장 느린 시드 33.1) · 6 · 200 · 200 · 65 · 300 · 실패 착지 = 머무름 끝 클리어 · 올려다보기 = 닿음 · 과녁이면 끝 · 자르기 그림 = 몸통 조각 반복 · 시드별 측정 표
> v0.39 (2026-12-17) — **M11 탑 건물 키 (꺼진 채 — I-36 · H-98)**: battle.tower.every_clears (빈칸) · floors 6 · hp_pct 200 · weight_pct 200 · fall_pct 70 · reward_pct 300 · fx tower.* · 문구 3 · 보너스 관문 규칙 · 이벤트 towerWarn · spawn · destroy · land tower · 연출 · 완료 조건
> v0.38 (2026-12-08) — **M9 C 켬 (H-95 줄인 안)**: 천장 2 · follow_line 0.6 · min_step 0.05 · 보너스 100/높이 (측정 — 1000은 자동 −3분) · 신기록 = 점프마다 1번 (규칙 글 맞춤) · 카메라 ≤ 개미 발 · 신기록! 화면 고정 · 시드 5개 표 · 완료 조건
> v0.37 (2026-12-08) — **M9 높이 연출 · 신기록 키 (꺼진 채 — I-29 · H-95 줄인 안)**: battle.jump.ceiling_y 1 · battle.camera.follow_line (빈칸) · battle.record.min_step (빈칸) · debris_per_height 0 · fx camera.* · record.* · height.* · 문구 4 · 카메라 목표 · 신기록 규칙 · 이벤트 record · 세이브 best_height · 연출 · 완료 조건
> v0.36 (2026-12-01) — **M10 C 켬 (H-92)**: 일개미 5마리 · 20 · 4초 · 강화 3행 (숫자 +1 × 10 · 빠르기 +10% × 10 · 재화량 +12% × 5) · 쓸기 표 (강화 다 산 시각 · 더미 · 늦은 Lv) · 완료 조건
> v0.35 (2026-12-01) — **M10 일개미 강화 + 굴 앞 더미 키 (꺼진 채 — I-31 · H-92)**: economy.workers · carry_cap · trip_s (빈칸 = 지금 운반 길) · stat worker_count · worker_speed · worker_yield (행은 C) · fx pile.* · worker.load_px · nest.dot_* · 문구 9 · 더미 · 왕복 규칙 · 세이브 `pile` · 연출 · 완료 조건
> v0.34 (2026-11-17) — **M8-W C 켬 (H-88)**: 웨이브 크게 2–3 … 4–6 · gap 0.05 · 쉼 3 · 무게 0.25 · 연쇄 +10% / 50% · 착지 = 끝 · 시드 5개 표 (강화 다 산 시각 · 연쇄 분포) · 완료 조건
> v0.33 (2026-11-17) — **M8-W 줄줄이 웨이브 키 (꺼진 채 — I-35 · H-88)**: stages 칸 wave_min · wave_max · wave_gap · wave_rest_s (빈칸) · battle.wave.* (무게 0 · 보너스 0) · fx wave.* · 문구 3 · 규칙 · 이벤트 waveStart · waveEnd · destroy chain · bonus · 연출 · 완료 조건
> v0.32 (2026-11-13) — **M8-D 층 손맛 키 (H-85 · 읽는 코드 = B)**: floor_break 새 키 15개 (세기 · 히트스톱 · 판 2조각 · 털썩 · 이음매 먼지 · 층 칸 번쩍 · 층 금) · 값 4개 바꿈 · building_art floor_debris_file (주택 = 벽 조각 #121) · 가장 센 층 < 파괴 검사 · 연출 표 · 완료 조건
> v0.31 (2026-11-12) — **M8 다음 건물 섞기 켬** (I-34): 스테이지 N = 지금 건물 비중 3 + N+1 건물 비중 1 · 마지막 스테이지 = 앞 건물 비중 1 · 층 1 ~ 4 그대로 · 시드 5개 표 · 단일 강화 퇴보 검사 = 건물 100채 × 시드 5개 · 3%p (H-82) · 완료 조건
> v0.30 (2026-11-12) — **M8 C 켬** (H-81): 풀 = 스테이지마다 지금 건물 1 ~ 4층 · 흔들기 0.4 · 연달아 15% · 건물 생성 난수 따로 (spawn 스트림) · 쓸기 표 (층 상한 × 흔들기 × 연달아 · 시드 5개) · 건물 2종 섞기 = 제안 · 완료 조건
> v0.29 (2026-11-12) — **M8 층 건물 + 섞어 나오기 데이터 (꺼진 채)** (I-25 · H-62): stage_pool 시트 (스테이지마다 지금 건물 · 1층) · spawn_jitter_ratio · double_pct · double_delay_s · building_art cut_roof_ratio · floor_*_file (주택 쌓기 F-09) · fx floor_break.* · 이벤트 floorBreak · 규칙 · 연출 · 완료 조건
> v0.28 (2026-11-12) — I-33 · H-78 받쳐! 과녁 확률 70 (체인도 chance_pct · 안 나온 점프 = 체인 건너뜀) · 난수 순서 한 줄
> v0.27 (2026-11-11) — H-76 "과녁은 ×1에서만" 토스트: toast.targets_x1 · fx targets_x1.toast_ms (배속이 max_speed를 넘는 순간 · 처음 켤 때)
> v0.26 (2026-11-11) — **M7-E C 켬** (H-73): 체력 30 · 강화 7종 · action defend · tap_route state · 힘 0.12 · 반동 1.5 (새 키) · 과녁 자리 dx 0.3 · 운반 6 · 0.2 · fx lift_ms · recoil_* · hint_count · art_config 받쳐! 그림 3 · 문구 2 · **받치기 반동 규칙 (I-32 — "같이 올라감" 대체)** · B · B2 다르게 한 점 · 측정 표 · M7-E A · B · B2 머지 기록
> v0.25 (2026-11-10) — M7-E 체력 + 받치기 데이터 (꺼진 채): targets.action · tap_route · battle.defend.* · economy.carry_ants · carry_interval_s · upgrades.per_level_add 칸 (강화 3행 = C) · fx defend.* · ring.plate_alpha · 문구 10 · 이벤트 defend · deposit index · count · 치트 `?cheat` · 완료 조건 (I-27 · I-28 · H-66 · H-67 · H-69 · I-30) · M7-D C 머지 기록
> v0.24 (2026-11-09) — M7-D C 켬 (H-64): targets.mode chain · chain_life 0.7 · 0 · chain_max_speed 1.0 · **targets.max_speed 1.0 (새 키 — ×1.5 이상 과녁 없음 = 링만)** · ring_s 0.6 · 문구 "완벽 점프!" · "점프!" · 완료 조건 고침 · 측정 표
> v0.23 (2026-11-09) — M7-D 터치 다듬기 데이터 (지금 그대로): targets.mode · chain_* · ring.body_px · hint_count · 문구 2 · 개미 착지 = 과녁 끝 · 계산 슬로 · 연출 · 완료 조건 (I-26 · H-61)
> v0.22 (2026-11-09) — M7 C 켬: strong_jump.mode timing · targets.count 2 · 3 · 측정 표 · M7 머지 기록
> v0.21 (2026-11-07) — M7 링 데이터 (꺼진 채): strong_timing.style ring · ring_s · perfect_s · good_s · tap_max_y · perfect_height_mult · targets.end_on_hang · lead_s · 등급 이벤트 · 링 연출 · 완료 조건 (I-24 · H-56 · 대표 결정)
> v0.20 (2026-11-07) — M7 터치 개편 데이터 (꺼진 채): strong_jump.mode · strong_timing.* · targets.* · rng_seed · fx · 문구 · 이벤트 7개 · 연출 · 완료 조건 (I-23 · H-51)
> v0.19 (2026-11-07) — M6 마무리: art_config.strip_popup_y ("+N" = 굴 입구 높이) · 금 = 건물 그림 모양으로 가림 (H-49) · M6 B · C 머지 기록
> v0.18 (2026-11-07) — M6 C 켬: art_config.env_enabled TRUE · impact_file impact.png · 로딩 시간 측정 · M6 A 머지 기록
> v0.17 (2026-11-06) — M6 건물 · 배경 아트 데이터 (꺼진 채): buildings.art_id · building_art 시트 · art_config env_* · fx_config 파괴 이펙트 · 연출 · 완료 조건 (H-42)
> v0.16 (2026-11-06) — M5-D 점프력 A안: 12%/Lv · 최대 Lv 3 · 비용 다시 맞춤 · 단일 강화 퇴보 0건 · 옛 세이브 Lv 자르기 (H-41)
> v0.15 (2026-11-06) — M5-D 균형: 강화 비용 낮춤 (도움닫기 0.5 유지 — I-21) · 측정 · 점프력 퇴보 1건 남음 (효과 안은 [계획 먼저])
> v0.14 (2026-11-06) — M5 C 도움닫기 켬: battle.jump.windup_s 0.5 · strip.ambient_carry_amount 지움 · 측정 (0 · 0.3 · 0.5) · M5 A · B 머지 기록
> v0.13 (2026-11-06) — M5 도움닫기 데이터: battle.jump.windup_s (0 = 끔) · windupStart 이벤트 · 웅크림 = 도움닫기 전체 · 완료 조건 (H-34 · I-20) · M3-E · M4 머지 기록
> v0.12 (2026-11-05) — M3-E 배속 데이터: speed.levels · speed_fx.* · motion.strike.min_wall_ms · hud.speed · 입력 · 연출 · 완료 조건 (H-28) · M3-D 머지 기록
> v0.11 (2026-11-05) — M3-D 공격 손맛 데이터: fx_config finisher.* · impact.* · hitstop.hit_ratio_max · art_config.impact_file · 연출 · 완료 조건 (H-27)
> v0.10 (2026-11-04) — M3-C 모션 데이터: fx_config motion.* · art_config 기본값 (그림 ×1.5 · 무기 ×1.3 · 머리 ×1.3 · 표정 900ms) · 연출 · 완료 조건 (H-21 · H-22)
> v0.9 (2026-11-04) — M4 강화 데이터: upgrades 시트 · economy 키 · 문구 · 이벤트 · 연출 · 완료 조건 (H-17 · I-13) · M3 B 머지 기록
> v0.8 (2026-11-04) — §3-5 아트 좌표 = art/game 납품본 측정값 · 무기 이름 = README
> v0.7 (2026-11-04) — M2 머지 커밋 기록
> v0.6 (2026-11-04) — M3 아트 데이터: art.xlsx 5시트 · 연출 목록 · 완료 조건 (H-12 계획 승인). 규격 = `docs/art.md`
> v0.5 (2026-11-04) — M2 타격감: fx_config · strike combo 인자 · 연출 목록 · 완료 조건 (H-10 계획 승인)
> v0.4 (2026-11-04) — M1 머지 커밋 기록
> v0.3 (2026-11-04) — M1 데이터 구조 · 이벤트 목록 · 연출 목록 · 완료 조건 (H-05 계획 승인)
> v0.2 (2026-11-04) — M0 머지 커밋 기록 · 기획서 회차 v0.4
> v0.1 (2026-11-04) — 뼈대 (M0 저장소 세팅). 마일스톤 요청서가 올 때마다 채운다

## 0. 개발 규칙
- `CLAUDE.md` "반드시 지킬 규칙" · "Unity 이식 원칙" 그대로
- 기획 정본 = 기획서 Artifact (지금 v0.4 — https://claude.ai/artifact/7mVinfNzvJsdpBkU972TxZ). 이 문서는 기획서를 **구현 기준**으로 옮긴 것
- v0.4 변경: §6 그림 굴 입구 = 띠 우측 끝 · [굴] 버튼으로도 개미굴 진입 · §10 DD 위치 (기획 + DD 겸하는 Claude Code 창) · §11 요청서 #1 원문

## 1. 범위
- 지금 범위: **M7 터치 개편** (I-23 · H-51 → H-56 · I-24) — 강점프 = **줄어드는 링** (기회는 가끔 · 링이 발밑 원에 겹칠 때 아래 절반 탭 · PERFECT = 초강점프 · GOOD = 강점프 · 너무 빠름 = 헛발) · **터치 과녁 = 건물 단위** (닿기 직전 등장 · 위쪽만 · 탭 = 추가 1타 · 다 맞히면 PERFECT 보너스 1타). **core 규칙 변경** (시드 난수 · `battleTap` · 배속 = core 입력 `setTimeScale` · 기회 도움닫기만 실제 시간). C부터 켬 (`strong_jump.mode` timing · 과녁 2 ~ 3 — [ART] · [FX]로 그림만 끌 수 있음 · 판정은 키로)
- M6 (끝): 건물 · 배경 아트 (`183f214`) · view만
- M4는 core 규칙이 바뀐다 (재화 · 강화 반영 전투 값). 강화 0이면 `npm run measure` = M3 표
- **M12 (I-37)**: 오프라인 보상을 범위 안으로 — 아래 §3-3 「M12 오프라인 규칙」
- 범위 밖: 체력 강화 · 하드 재화 · 오프라인 중 진행 · 광고 · 결제 2배 · 푸시 · 장비 수치 · 개미굴 방 기능 · 필살기 · 반격
- 끝난 것: M1 코어 루프 · M2 타격감 · M3 아트 적용 B (파츠 조립 · [ART] 패널) — §7

## 2. 폴더 구조
```
src/core/    규칙 · 판정 · 수치 (엔진 · DOM 참조 금지 — Unity 이식)
src/view/    그리기 · 연출 · UI (Phaser)
src/data/    *.json (design/tables/*.xlsx → npm run data — 직접 편집 금지)
src/tests/   Vitest
design/tables/  데이터 원본 시트 (README.md)
tools/       build_data · validate_data
scripts/     ci_smoke
art/production/ (원본) · art/game/ (게임용) — 아트가 들어올 때 만든다
```

## 3. 데이터 구조

원본 = `design/tables/*.xlsx` → `npm run data` → `src/data/*.json`. 검사 = `tools/validate_data.mjs` (PK 중복 · FK · 스테이지 연속 · 비율 합 · 범위 · 필수 문구 키).

### 3-1. `buildings.xlsx` › buildings → `buildings.json` (표)
| Column명 | 데이터 타입 | 설명 | 예시 데이터 |
|---|---|---|---|
| building_id | string (PK) | 건물 ID. 중복 불가 | `bld_hut` |
| name | string | 이름 (표시용) — **M6부터 그림 이름** (H-42 Q2 · `building_id`는 그대로 — 세이브 · FK) | 주택 |
| art_id | string? (FK → `art.xlsx` building_art) | **M6** 건물 그림 — 빈칸 = 도형. 8행 ↔ 그림 6장 = 그림 높이 순 · 7 · 8 = 사무실 · 시청 색 바꿈 (H-42 Q1) | house |
| hp | int | 건물 HP | 60 |
| fall_speed | float | 낙하 속도 (전투 구역 높이 / 초) | 0.1 |
| weight | float | 무게 — **M7-E 받치기** lift ÷ weight (I-28). 지금 모두 1.0 · 스테이지별 값 = C 측정 제안 | 1.0 |
| debris_reward | int | 파괴 시 잔해 — **M4부터 실제 재화** (H-01 #13 → I-12). 파괴 + `economy.carry_delay_s` 뒤 `deposit` | 60 |
| is_boss | bool | 보스 건물 — 지금 로직 없음 (H-01 #14) | FALSE |

### 3-2. `stages.xlsx` › stages → `stages.json` (표)
| Column명 | 데이터 타입 | 설명 | 예시 데이터 |
|---|---|---|---|
| stage | int (PK) | 스테이지 번호. 1부터 빈칸 없이 | 1 |
| building_id | string (FK → buildings.building_id) | 이 스테이지에 떨어지는 건물 | `bld_hut` |
| buildings_to_clear | int | 클리어에 필요한 파괴 수 (착지한 건물은 안 셈 — H-01 #5) | 3 |
| wave_min · wave_max | int? (≥ 1 · max ≥ min) | **M8-W (I-35 · H-88)** 웨이브 건물 수 — 웨이브마다 spawn 난수 1번 (min < max일 때만) · 남은 깰 수 넘지 않게 자름 · 빈칸 = 1 (한 채씩 — 지금) | 2 · 3 (C) |
| wave_gap | float? (≥ 0) | **M8-W** 줄 간격 = 아래 건물 꼭대기 (밑면 + `building.height_ratio`) ~ 다음 밑면 (전투 구역 높이 비율) · 빈칸 = 0 | 0.05 (C) |
| wave_rest_s | float? (≥ 0) | **M8-W** 웨이브 사이 숨 고르기 (게임 초) · 빈칸 = 지금 `spawn_delay_s` (흔들기 · 연달아 그대로) | 3 (C) |
| offline_per_min | int? (≥ 0 · 채운 값끼리 줄지 않음) | **M12 (I-37)** 그 스테이지 **자동 전투 수입 /분** (건물 보상 · 연쇄 포함) — `measure --offline`으로 뽑아 시트에 (시드 5 × 자동 싼 · 공격 · 60분 · ×1 · 탑 끔 · 그 스테이지에 있던 시간 동안 보상 합 ÷ 분 · **앞 스테이지보다 작으면 앞 값** — Q3) · 손 플레이 수입은 안 들어감 · 빈칸 = 0 · 마지막 행 = 그 뒤 스테이지 | **345 · 520 · 520 · 520 · 724 · 925 · 925 · 2700** (M12 C — 측정 345 · 520 · 450 · 519 · 724 · 925 · 674 · 2700 → 줄지 않게) |

- 마지막 행을 넘는 스테이지 = 마지막 행 반복 (`game_config` `stage.beyond_last_row` = `repeat_last`, H-01 #12)
- **M8-W 줄줄이 웨이브 규칙 (H-88)**: 웨이브 시작 = 건물 N채를 아래부터 위로 한꺼번에 고름 (건물 · 층 — 지금 순서) · **맨 아래 = 지금 `building` (판정 · 과녁 · 링 · 받치기 대상 — 그대로)** · 위 건물 (`stack`) = 아래 꼭대기 + gap 자리 (core가 매 스텝 맞춤 · 맨 아래 낙하 속도로 같이 · y > 1이어도 자르지 않음 — M9) · 맨 아래 파괴 → **바로 다음이 맨 아래** (생성 대기 없음) · 맨 아래 착지 = 데미지 지금 식 → **`land_ends_wave`면 그 웨이브 끝 · 위 건물 사라짐 (깬 수 아님)** → 쉼 (`wave_rest_s`) 뒤 다음 웨이브 · 스테이지 클리어 · 후퇴 = 줄 비움 · 받치기 무게 = 맨 아래 + `weight_coef` × 위 무게 합 (줄 전체가 같이 올라감) · **연쇄 = 웨이브 안에서 착지 없이 연달아 깬 수** (웨이브 시작 · 착지 = 1부터) · 잔해 = `floor(보상 × (1 + min(상한, chain_bonus_pct × (연쇄 − 1)) ÷ 100))` · 꺼진 채 (칸 빈칸 · 무게 0 · 보너스 0) = 지금 그대로
- **C 켬 (H-88)**: 웨이브 크기 (스테이지 1 ~ 8) 2–3 · 2–3 · 2–4 · 3–4 · 3–5 · 3–5 · 4–6 · 4–6 · gap 0.05 · 쉼 3초 · 무게 0.25 · 연쇄 +10% (상한 50%) · 착지 = 웨이브 끝 — 쓸기 (60분 · 시드 5개 평균 · 자동 두 정책 + 손 · M8 C와 같은 하네스):

| 웨이브 (gap 0.05 · 쉼 3 · 무게 0.25) | 자동 st 8 (싼 / 공격) | 가장 느린 시드 | 손 st 8 · 손 ÷ 자동 | 맞으며 깬 판 자동 / 손 | 후퇴 자동 / 손 | 체인 셋째 | 연쇄 평균 자동 / 손 | 연쇄 보너스 몫 자동 / 손 | **강화 다 산 시각** 싼 / 공격 / 손 | 연쇄 분포 손 1·2·3·4·5+ | 잔해 자동 / 손 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 끔 (M8) | 22.7 / 20.9 | 24.3 | 7.3 · 3.1배 | 15 / 7% | 15.2 / 0.6 | 52% | 1 / 1 | 0 | 37.9 / 36.3 / 27.2분 | 100 · 0 · 0 · 0 · 0% | 82,298 / 98,240 |
| **크게 · +10% (C)** | **22.4 / 23.9** | **26.5** | 8.2 · 2.8배 | 70 / **11%** | 24.6 / **5.8** | 73% | 2.07 / 3.32 | 8.4 / 13.9% | **32.1 / 32.5 / 18.6분** | 30 · 21 · 19 · 18 · 11% | 122,580 / 183,752 |
| 크게 · +5% | 25.7 / 24.2 | 28.2 | 10.2 · 2.6배 | 70 / 9% ❌ | 27.0 / 6.6 | 75% | 2.00 / 3.27 | 4.2 / 7.4% | 34.6 / 33.3 / 20.3분 | 31 · 21 · 19 · 18 · 11% | 110,270 / 166,910 |
| 크게 · +0% | 24.8 / 23.6 | 27.3 | 9.2 · 2.8배 | 75 / 11% | 26.6 / 6.0 | 76% | 1.95 / 3.33 | 0 | 35.4 / 34.3 / 21.0분 | 30 · 22 · 19 · 18 · 12% | 103,954 / 155,838 |

  (공식 `--defend --seeds 5` = 자동 22.4 (17.6 ~ 26.3) / 23.9 (21.7 ~ 26.5)분 · 손 8.7분 · 손 ÷ 자동 2.7배 · 맞으며 깬 판 손 10 (7 ~ 12)% · 자동 70% · 후퇴 자동 24.6 / 손 4.8 · 체인 셋째 75% — 손 값은 손 모델 난수 차례 때문에 쓸기 표와 ±1 다름) · **강화를 다 사는 시각이 자동 −5분 · 손 −9분** — 보너스를 내려도 1 ~ 2분만 늦어짐 (원인 = 웨이브 밀도 · 보너스 아님) → 보너스 그대로 · 수입 소비처는 M10 (일개미 강화 — H-88 ⑥) · `--upgrades` 단일 강화 퇴보 0건 (H-82)
- **M8**: 실제로 떨어지는 건물 · 층수 = 아래 `stage_pool` (`stages.building_id`는 풀에 그 스테이지 행이 없을 때만 — 검증이 막음)

### 3-2b. `stages.xlsx` › stage_pool → `stage_pool.json` (표 · **M8** — I-25 · H-62 · core가 읽음)
| Column명 | 데이터 타입 | 설명 | 예시 데이터 |
|---|---|---|---|
| stage | int (FK → stages.stage) | 스테이지 | 3 |
| building_id | string (FK → buildings.building_id) | 이 스테이지에 나올 수 있는 건물 | `bld_villa` |
| weight | int (≥ 1) | 뽑힐 비중 (스테이지 안 합으로 나눔) | 3 |
| floors_min · floors_max | int (1 ~ 6 · min ≤ max) | 층수 범위 (같으면 고정) | 2 · 3 |

- 건물이 생길 때마다 **시드 난수**: 건물 1번 (그 스테이지 행이 2개 이상일 때만) · 층수 1번 (min < max일 때만) → **고를 게 없으면 안 뽑음 = 난수 순서 그대로**
- 행 순서 = `building_id` 순 (시트 순서 · 객체 키 순서에 안 기댐) · 누적 비중 `rng.int(합)` (정수)
- 검증: FK 2개 · 비중 ≥ 1 · 층수 1 ~ 6 · min ≤ max · 스테이지마다 1행 이상 · 같은 (스테이지, 건물) 한 번
- **A = 꺼진 채** (스테이지마다 1행 · 1층) → **C 켬 (H-81)**: 스테이지마다 지금 건물 · **1 ~ 4층** (비중 1) — 쓸기 (60분 · 시드 5개 평균 · 자동 두 정책 + 손):

| 층 상한 · 흔들기 · 연달아 | 자동 st 8 (싼 / 공격) | 가장 느린 시드 | 손 st 8 · 손 ÷ 자동 | 맞으며 깬 판 자동 / 손 | 후퇴 자동 / 손 | 버려진 · 층당 타수 | 체인 셋째 |
|---|---|---|---|---|---|---|---|
| 1 · 0 · 0 (지금) | 22.7 / 24.8 | 28.2 | 6.5 · 3.5배 | 7 / 4% | 12.4 / 0.6 | 3% · 15.0 | 52% |
| 2 · 0.4 · 15 | 23.9 / 23.7 | 25.7 | 6.6 · 3.7배 | 13 / 4% | 14.2 / 1.0 | 5% · 9.9 | 52% |
| 3 · 0.4 · 15 | 22.9 / 24.0 | 27.8 | 7.0 · 3.3배 | 11 / 4% | 14.2 / 1.2 | 7% · 6.9 | 54% |
| **4 · 0.4 · 15 (C)** | **23.9 / 23.6** | **25.4** | 7.4 · 3.3배 | **17 / 6%** | 15.6 / 1.2 | 8% · 5.5 | 54% |
| 4 · 0.2 · 15 | 24.3 / 22.9 | 25.5 | 7.1 · 3.4배 | 17 / 6% | 15.6 / 1.4 | 8% · 5.5 | 55% |

  (12조합 모두 20 ~ 27분 · 가장 느린 시드 ≤ 30분 — 전체 표 = M8 C PR 본문) · 층수별 착지 (자동 진행): 1층 17% · 2층 22% · 3층 23% · 4층 26% — 층이 많을수록 조금씩 어려움 (넘친 데미지 버림: 데미지 ≈ 층 HP일 때 층마다 한 타 더 — 강화 하나만 보는 퇴보 검사 (건물 20채)는 ±1 ~ 2채 흔들림이 "퇴보"로 잡힘 → 검사 = 건물 100채 × 시드 5개 · 3%p (H-82 — §3-6))
- **다음 건물 섞기 켬 (I-34 — H-81 제안 중 "다음")**: 스테이지 N = 지금 건물 **비중 3** + 스테이지 N+1 건물 **비중 1** (4채 중 1채 = 다음 스테이지 맛보기) · **마지막 스테이지 (8) = 섞을 다음 없음 → 앞 스테이지 건물 (병원) 비중 1** · 층수 1 ~ 4 그대로 · 풀 16행 (위 C 쓸기와 같은 하네스 · 시드 5개 평균 — H-79):

| 풀 (층 4 · 0.4 · 15) | 자동 st 8 (싼 / 공격) | 가장 느린 시드 | 손 st 8 · 손 ÷ 자동 | 맞으며 깬 판 자동 / 손 | 후퇴 자동 / 손 | 버려진 · 층당 타수 | 체인 셋째 |
|---|---|---|---|---|---|---|---|
| 지금 건물만 (C) | 23.9 / 23.6 | 25.4 | 7.2 · 3.4배 | 17 / 6% | 15.6 / 1.0 | 8% · 5.5 | 54% |
| 다음 섞기 · 8 = 혼자 | 24.8 / 23.1 | 27.5 | 8.1 · 3.2배 | 16 / 7% | 16.6 / 1.2 | 8% · 5.5 | 55% |
| **다음 섞기 · 8 = 앞 건물 (켬)** | **22.7 / 20.9** | **24.3** | 7.2 · 3.2배 | **15 / 7%** | 15.2 / 0.6 | 9% · 5.3 | 53% |

  (손 값은 쓸기 하네스의 손 모델 난수 차례 때문에 C 표와 ±0.2 다름 — 같은 실행 안에서만 비교) · 8 = 혼자면 마지막 스테이지가 가장 느린 시드 27.5분 (위쪽 끝 가까움) · 앞 건물을 섞으면 24.3분 · 공격 우선 평균 20.9분 (가장 빠른 시드 19.5 — 아래쪽 끝 가까움)
- **층 건물 규칙 (H-62)**: 층 N개 · 층 HP = `floor(건물 HP ÷ N)` · 나머지 = 1층 (합 = 건물 HP) · 타격 = 맨 아래층부터 · 층 HP 0 = `floorBreak` (그 층만) · **넘친 데미지 = 버림** · 마지막 층 (지붕) 0 = `destroy` (지금 그대로) · 착지 데미지 = `ceil(남은 층 HP 합 × landing_damage_coeff)` · core는 밑면 y만 (판정 · 낙하 · 착지 그대로) · 잔해 = 파괴 때 한 번 (경제 그대로) · 과녁 · 링 = 건물 단위 (체인 = 지금 규칙) · N = 1이면 지금 그대로

### 3-3. `config.xlsx` › game_config → `game_config.json` (키-값)
| Column명 (key) | 데이터 타입 | 설명 | 예시 데이터 |
|---|---|---|---|
| layout.frame_width · frame_height | int | 프레임 크기 (G-03) | 720 · 1560 |
| layout.hud_ratio · battle_ratio · strip_ratio | float | HUD / 전투 / 띠+메뉴 높이 (프레임 높이 기준, 합 = 1 — 기획서 §6) | 0.06 · 0.84 · 0.1 |
| layout.strip_menu_height_ratio | float | 메뉴 버튼 높이 (띠 높이 기준) | 0.62 |
| layout.challenge_button_y_ratio | float | [도전] 버튼 위쪽 여백 (전투 구역 높이 기준) | 0.06 |
| battle.ant.max_hp | int | 개미 HP (다리 스탯 "체력" 자리) — **M7-E C 30** (I-27 · 체력 강화 +10 × 7 = 최대 100) | 30 |
| battle.ant.height_ratio | float | 개미 키 — 건물 밑면이 여기까지 내려오면 착지 | 0.07 |
| battle.ant.width_ratio | float | 개미 그림 폭 (프레임 폭 기준) | 0.16 |
| battle.ant.down_duration_s | float | 기절 시간 (전투 정지) | 1.2 |
| battle.ant.refill_hp_on_stage_start | bool | 스테이지 시작마다 HP 가득 (H-01 #6) | TRUE |
| battle.jump.height_ratio | float | 자동 점프 최고점 (다리 스탯 "점프력" 자리) | 0.42 |
| battle.jump.ceiling_y | float (1 ~ 5) | **M9 (I-29 · H-95)** 완벽 점프 천장 — 머리 (발 + 개미 키) ≤ 이 값 (전투 구역 높이 단위 · 1 = 화면 맨 위 = 지금). 강점프 · 자동은 그대로 (강점프 ≤ 1.0 검증 그대로) | 1 (C 2) |
| battle.jump.speed_ratio_per_s | float | 위아래 이동 속도 (다리 스탯 "점프 이동 속도" 자리) | 1.1 |
| battle.jump.ground_delay_s | float | 착지 후 다음 자동 점프까지 (도움닫기를 켜면 안 씀) | 0.25 |
| battle.jump.windup_s | float | **M5 도움닫기** — 0 = 끔 (지금처럼 ground_delay_s). 0보다 크면 자동 점프 전 대기 = 이 값 (방식 A — ground_delay_s 대신). 도움닫기 중 탭 = 바로 강점프 (skip — I-20) · 강화 대상 아님 · M5 C에서 0.5로 켬 (균형은 폰 확인 뒤 DD) | 0.5 |
| battle.strong_jump.height_mult · speed_mult · cooldown_s | float | 강점프 배율 · 속도 배율 · 쿨타임 (기획서 §9 미정 — 임시, H-01 #3) | 1.6 · 1.0 · 0 |
| battle.strong_jump.mode | enum (tap · timing) | **M7** 강점프 입력 — `tap` = 지금 (전투 구역 아무 데나 탭 · 도움닫기 중 skip — I-07 · I-20) · `timing` = 도움닫기 타이밍 (기회일 때 창 안 탭만). A · B = tap (꺼진 채) → **C = timing** | timing |
| battle.strong_jump.perfect_height_mult | float | **I-24** 링 PERFECT 초강점프 높이 배수 (GOOD = height_mult) — 전투 구역 위를 넘으면 자름. 측정: 1.6 · 1.9 · 2.2에서 60분 수입 차이 거의 없음 → 느낌용 (값어치는 나중 황금 과녁) | 1.9 |
| battle.strong_timing.chance_pct · min_gap_jumps | int | **M7** 도움닫기마다 기회 확률 (%) · 기회 사이 최소 점프 수 — 시드 난수 [가정] | 35 · 2 |
| battle.strong_timing.window_to · window_s | float | **M7** `style` circle 전용 — 맞는 창 끝 = 도움닫기 경과 비율 · 창 길이 = **실제 시간** (게임 시간 = × 배속, 창 시작은 도움닫기 시작보다 앞으로 안 감 — H-51 Q8). 창 밖 탭 = 기회 끝 (한 번만) | 0.9 · 0.15 |
| battle.strong_timing.style | enum (circle · ring) | **I-24** 타이밍 방식 — circle = 창 (M7 B) · **ring = 줄어드는 링** | ring |
| battle.strong_timing.ring_s · good_s | float | **I-24** ring: 링이 몸 원에 겹치기까지 실제 시간 · GOOD 폭 ± (실제 초). 기회 도움닫기 = `ring_s` + `good_s` **실제 시간** (배속 무시 — 기회 도움닫기만). 0.40 + 0.10 = 0.5초 = 보통 도움닫기 → ×1 자동 결과 그대로 (측정) · **H-64 C = 0.60** (계산 슬로 0.714 — 게임 결과 그대로 · 측정 GOOD 이상 σ 0.08 = 72 / 75 / 73% ×1 / ×2 / ×3) | 0.60 · 0.10 |
| (계산) 기회 슬로 | — | **H-61** 링 기회 도움닫기 동안 게임 시간 × `windup_s ÷ (ring_s + good_s)` (키 없음 — 기회 도움닫기 = 게임 시간으로 정확히 `windup_s` → 게임 결과 그대로 · 실제 시간만 늘어남). ring 0.4 = 1.0 (슬로 없음) · **0.6 = 0.714 (C)** | — |
| battle.strong_timing.perfect_s | float | **I-24** PERFECT 폭 ± (실제 초) ≤ good_s. 측정 (겹침 ± σ 0.08초): PERFECT 48 / 47 / 36% · GOOD 이상 73 / 71 / 62% (×1 / ×2 / ×3) | 0.05 |
| battle.strong_timing.tap_max_y | float | **H-54 ③** 이 높이 (전투 구역 비율) **아래 탭 = 타이밍만 · 위 = 과녁만** (엉뚱한 탭이 기회를 날리지 않게) · 과녁은 이 높이 + 0.05 위에만 (`action` strike). **M7-E `tap_route` state면 "과녁 없을 때 위쪽 탭 무시"로만** (H-69 — H-54 ③ 바뀜) | 0.5 |
| battle.targets.chance_pct · count_min · count_max | int | **M7** 매달림마다 과녁 확률 (%) · 과녁 수 (`count_max` 0 = 끔 → **C 2 · 3**). **I-33 체인도 읽음** — 닿기 직전 등장 때 난수 1번 (100이면 안 뽑음) · 안 나온 점프 = 체인 건너뜀 (받치기 체인 순서는 같은 건물 동안 그대로 · 건물이 바뀌면 1부터). **H-78 대표 70** — 측정 (`--defend --chance` · 시드 3개 평균): 100 / 70 / 50 = 자동 st 8 23.4 / 23.3 / 22.4분 · 손 st 8 6.9 / 7.4 / 7.0분 · 후퇴 0.7 / 1.0 / 1.3 · 잔해 96,260 / 103,880 / 106,850 · PERFECT 164 / 92 / 46 · 체인 셋째 53 / 53 / 51% | 70 · 2 · 3 |
| battle.targets.life_s | float | **M7** 과녁 수명 — **실제 시간** (core는 게임 시간 `life_s × 배속`으로 셈 — `setTimeScale`) | 1.2 |
| battle.targets.radius_ratio · min_dist_ratio | float | **M7** 판정 반지름 · 과녁끼리 최소 거리 ÷ 전투 구역 폭 (그림 지름 96px = 0.067 → 판정 조금 넓게) | 0.08 · 0.22 |
| battle.targets.miss_limit · perfect_bonus_strikes | int | **M7** 빈 곳 탭 이 횟수면 그 묶음 끝 (연타 · 매크로 막기) · 다 맞히면 보너스 타 (재화 아님) | 2 · 1 |
| battle.targets.end_on_hang | bool | **H-54 ①** FALSE = 건물 단위 (매달림이 끝나도 수명 동안 남음 · 끝 = 수명 · 파괴 · 착지 · 탭 = 떨어지는 건물에 1타) · TRUE = 매달림 단위 (M7 B — 매달림 약 0.2초라 사람이 못 맞힘) | FALSE |
| battle.targets.lead_s | float | **H-56 ①** 개미가 건물에 닿기 이만큼 전 (실제 초)에 등장 — 상승 중 · 정점 전에 닿을 때만 · 남은 과녁 있으면 안 나옴. 측정 (반응 모델 · 다 노림): 0.3 = 맞힘 75 / 73 / 61% (×1 / ×2 / ×3) | 0.3 |
| battle.targets.mode | enum (building · chain) | **I-26** building = 건물 단위 묶음 (M7 C) · **chain = 매달려 연타 체인** — 첫 과녁 = 닿기 `lead_s` 전 · 1개씩 · 맞히면 그 자리 1타 + 다음 과녁 (수명 = 첫 수명 − 순서 × step) · 놓침 · 빗나감 · 시간 끝 = 체인 끝 · `count_max`개 다 맞히면 PERFECT 보너스 · `count_max` 0 = 끔. A · B = building → **C = chain (H-64)** | chain |
| battle.targets.chain_life_s · chain_life_step | float | **I-26** 체인 첫 과녁 수명 · 다음마다 줄임 (실제 초 · 최소 0.15). **H-64 0.7 · 0** — 후보 중 PERFECT 묶음 가장 많음 (측정 ×1 1 / 2 / 3번째 48 / 74 / 19% · 셋째 ~ 20% = 어려움으로 받아들임) | 0.7 · 0 |
| battle.targets.chain_hold | bool | **I-26** 맞히면 다음 과녁 수명 동안 매달려 버팀 (닿기 전에 맞히면 닿을 때 붙임) | TRUE |
| battle.targets.chain_max_speed | float | **H-61** 이 배속보다 높으면 체인 대신 building 묶음 (×2 · ×3 매달림이 실제 0.1초 아래 — 측정). **H-64 1.0** (×1.5 첫 과녁 15% — 측정) | 1.0 |
| battle.targets.max_speed | float (> 0 · 비우면 제한 없음) | **H-64** 이 배속보다 높으면 **과녁 없음 = 링만** (×2 · ×3은 닿은 뒤 실제 0.3초 안에 착지 → 착지 = 끝이면 묶음 19 / 0% — 측정 · 과녁 없어도 ×3 손 수입 그대로). 1.0 = **과녁은 ×1만** · 묶음 방식은 키로 남김 | 1.0 |
| battle.targets.action | enum (strike · defend) | **M7-E (I-28 · I-32 · H-73)** 과녁 탭 = `strike` 1타 / `defend` **받치기** — 맞힘 = 그 건물 받치기 + **개미 반동** (아래 "받치기 반동") · 과녁 자리 = `battle.defend.target_*` · **체인 = 점프를 넘어서 셈** (한 점프 = 과녁 하나 · 버팀 없음) · `defend`면 `tap_route` state 필요 (검증). A · B · B2 = strike → **C = defend** | defend |
| battle.targets.tap_route | enum (zone · state) | **H-69** 탭 길 — `zone` = H-54 ③ (아래 = 링 · 위 = 과녁) / `state` = **과녁이 살아 있으면 화면 어디든 과녁** (빗나가면 체인 끝 = 연타 막음 그대로) · 없으면 링 기회. H-61 "착지 = 과녁 끝"이라 과녁과 링 기회 (땅에서 도움닫기)가 같은 시간에 없음. A · B = zone → **C = state** | state |
| battle.defend.push_power | float (> 0) | **I-28** 무게 1 · 받치는 힘 강화 0일 때 lift (전투 구역 높이 비율). **lift = push_power × 받치는 힘 % ÷ 100 ÷ weight × (1 − decay_pct ÷ 100)^n × (자동이면 auto_power_ratio)** · n = 이 건물을 이미 받친 수 · 건물 밑면 = min(`lift_max_y`, 밑면 + lift) (내려가지 않음 · **core는 바로 · 그림만 ease-out** `defend.lift_ms`). **H-73 C 0.12** — 쓸기 0.08 · 0.12 · 0.15 × 자동 비용 80 · 160 · 320 (§7 측정) · 0.15는 건물이 점프 높이 위로 떠 헛점프가 늘어 느려짐 | 0.12 |
| battle.defend.push_s | float (≥ 0) | 받친 뒤 건물 낙하 멈춤 (게임 초) | 0.15 [가정] |
| battle.defend.decay_pct · max_per_building | int | 같은 건물 다음 받치기마다 줄어듦 % (0 ~ 99) · 건물당 최대 (손 + 자동 합 — 넘으면 안 받침) | 30 · 3 [가정] |
| battle.defend.lift_max_y | float (> 0) | 건물 밑면이 이보다 높아지지 않음 — **자르는 곳은 이 키 하나** (M9 월드 좌표 때 이 키만 바꿈 — I-29 · 그래서 위 상한 검증 없음) | 0.9 [가정] |
| battle.defend.auto_power_ratio | float (0 ~ 1) | 자동 받치기 힘 = 손 × 이 값 (수동 > 자동) | 0.5 [가정] |
| battle.defend.auto_pct | int (0 ~ 100) | 강화 0일 때 자동 받치기 % — **매달림 시작마다 시드 난수 1번** (손 · 자동 공통 · 자동 % 합 = 0이면 **안 뽑음 → 난수 순서 그대로**). 0 = 끔 | 0 |
| battle.defend.target_dx_ratio · target_dy_ratio · target_jitter_ratio | float | **H-66 · H-72** 받치기 과녁 자리 (core가 정함) — x = 개미 가운데 ± dx (폭 비율 · 체인 순서마다 좌우 번갈아) · y = 건물 밑면 (등장 순간) − dy (높이 비율) · x · y ± jitter (시드 난수). **C dx 0.3** — 개미 · 링과 안 겹침 (화면 컷 · 손 모델은 자리와 상관없이 시간으로만 맞힘을 셈) | 0.3 · 0.04 · 0.04 |
| battle.defend.recoil_fall_mult | float (> 0) | **I-32 (H-73)** 반동 — 받친 뒤 개미 하강 속도 배수. 없으면 1 | 1.5 [가정 — 폰 확인] |
| (규칙) 받치기 반동 | — | **I-32 · H-73** (H-69 "개미 같이 올라감 · 매달림 연장" 대체): **손** = 매달려 있으면 바로 받치기 + 반동 (매달림 끝 · 하강 × `recoil_fall_mult` — 그 점프 타격 끝) · **닿기 전에 맞힘** = 닿는 순간 1타 친 뒤 받치기 + 반동 · **끝내 못 닿고 정점** = 그 자리에서 받침 (B) · **자동** = 난수는 매달림 시작 (순서 그대로) · 받침은 **매달림이 끝날 때** (치고 내려오며 — 손으로 받친 매달림은 자동 없음) · **체인** = 같은 건물에서 다음 점프 과녁 = n + 1 · 놓침 · 빗나감 · 건물 바뀜 = 끝 · **3 / 3 = 그 순간 마무리 1타 (`perfect_bonus_strikes`) → 받치기 + 반동** | — |
| (규칙) 개미 착지 = 과녁 끝 | — | **H-61** 묶음 · 체인 공통 — 개미가 땅에 닿으면 남은 과녁 즉시 끝 ("착지했는데 때림" 고침 · 키 아님) | — |
| battle.rng_seed | int (1 ~ 2³²−1) | **M7** core 시드 난수 (xorshift32) 시작값. 뽑는 순서 고정: 도움닫기 시작마다 1번 (기회) · 과녁 묶음마다 확률 1번 + 개수 1번 + 위치 시도 · **I-33 체인 = 닿기 직전 등장 때 확률 1번 (`chance_pct` < 100일 때만)** → 받치기 과녁 흔들기 x · y (나올 때) · **M7-E** 매달림 시작마다 자동 받치기 1번 (자동 % > 0일 때만) · **M8 건물 생성 = 따로 난수 (spawn 스트림 · 시작값 `rng_seed ^ 0x5bd1e995`)** — 건물 생성마다 건물 1번 (풀 2행 이상일 때) · 층수 1번 (min < max일 때) · 다음 건물까지 흔들기 1번 (`spawn_jitter_ratio` > 0) · 연달아 1번 (`double_pct` > 0) · **M8-W 웨이브 시작마다 크기 1번 (`wave_min` < `wave_max`일 때만) → 줄 건물마다 건물 · 층수 (아래부터)** — 고를 게 없으면 안 뽑음 · 터치 · 자동 받치기 난수와 안 섞임 (손 · 자동 · 키를 켜고 끌 때 같은 시드면 같은 건물 순서). 세이브에 난수 상태 안 넣음 [프로토만] | 20261107 |
| battle.arm_damage | int[] (4개) | 팔 1 ~ 4 슬롯 1타 데미지 (장비 회차에 표로) | 10,10,10,10 |
| battle.strike_interval_s | float | 매달려 있는 동안 팔 타격 간격 | 0.12 |
| battle.strike_interval_min_s | float | 공격속도 강화 하한 — 간격이 이보다 짧아지지 않음 (M4 · 지금 표 최대 Lv = 0.067초라 안 닿는 안전값) | 0.06 |
| battle.combo_window_s | float | 연타가 이어지는 시간 — 같은 건물에서 마지막 타격 뒤 이 안에 다음 타격 (M2 · H-10: 자동 점프 한 사이클 ≈ 1.0초) | 1.2 |
| battle.arm_order_resets_each_jump | bool | TRUE = 점프마다 팔 1부터 / FALSE = 이어서 (H-01 #2) | FALSE |
| battle.landing_damage_coeff | float | 착지 데미지 = ceil(건물 남은 HP × 계수) (I-08) | 0.5 |
| battle.building.height_ratio · width_ratio | float | 건물 크기 | 0.16 · 0.5 |
| battle.building.spawn_bottom_ratio | float | 건물이 나타나는 높이 (밑면) | 1.0 |
| battle.building.spawn_delay_s | float | 다음 건물까지 | 0.6 |
| battle.building.landed_linger_s | float | 착지한 건물이 남는 시간 (깔린 동안 탭 무시) | 0.6 |
| battle.building.spawn_jitter_ratio | float (0 ~ 0.9) | **M8 (I-25 · H-62)** 다음 건물까지 = `spawn_delay_s` × (1 ± 이 값) — spawn 난수 1번 (0이면 안 뽑음). **C 0.4** (0.6초 → 0.36 ~ 0.84초) | 0.4 |
| battle.building.double_pct · double_delay_s | int (0 ~ 100) · float | **M8** 이 확률로 다음 건물이 짧은 간격 (`double_delay_s`)으로 연달아 — 리듬 깨기 · 한 번에 한 채 그대로 · spawn 난수 1번 (0이면 안 뽑음). **C 15 · 0.15** | 15 · 0.15 [가정] |
| battle.wave.weight_coef | float (≥ 0) | **M8-W (H-88)** 받치기 무게 = 맨 아래 + 이 값 × 위에 쌓인 무게 합 (줄이 길수록 덜 올라감) · 0 = 끔 · **C 0.25** (0.5 = 손 후퇴 ↑) | 0.25 |
| battle.wave.chain_bonus_pct · chain_bonus_cap_pct | int · int | **M8-W** 연쇄 보너스 % (연쇄 하나마다) · 상한 % — 연쇄 = 웨이브 안에서 착지 없이 연달아 깬 수 · 0 = 끔 · **C 10 · 50** | 10 · 50 |
| battle.wave.land_ends_wave | bool | **M8-W (H-88 ②)** 맨 아래 착지 = 그 웨이브 끝 (위 건물 사라짐 · 깬 수 아님) — 끄면 줄이 이어져 후퇴 폭증 (측정: 자동 15 → 30 ~ 42) | TRUE |
| battle.camera.follow_line | float? (0 ~ 1] | **M9 (H-95)** 카메라 목표 높이 = `max(0, 개미 머리 − 이 값)` (**core 파생값** — 과녁 자리 · 탭 변환에 씀 · 움직임 = view) · 빈칸 = 카메라 고정 (지금) | 빈칸 (C 0.6) |
| battle.record.min_step · debris_per_height | float? · int (≥ 0) | **M9 (H-95)** 최고 높이 신기록 = 개미 머리 최고 높이가 이전 기록보다 `min_step` 이상 높을 때 (빈칸 = 끔) · 보너스 잔해 = `round(늘어난 높이 × debris_per_height)` (0 = 없음) — 높이는 (점프력 Lv × 점프 종류)로 정해져 신기록 횟수가 유한 (파밍 불가) | 빈칸 · 0 (C 0.05 · **100** — 측정: 1000은 첫 자동 점프 +490이 초반을 당겨 자동 st 8 −3분) |
| battle.tower.every_clears | int? (≥ 1) | **M11 (I-36 · H-98)** 스테이지 클리어 **이 횟수마다** 스테이지 끝 단독 마무리 탑 1채 · 빈칸 = 끔 | **3** (M11 C) |
| battle.tower.floors · hp_pct · weight_pct · fall_pct · reward_pct | int · int · int · int (1 ~ 100) · int | **M11** 탑 = 그 스테이지 `stages.building_id` 건물 × 배수 (**새 건물 행 없음** — `bld_tower` = 이미 "시청 (노을)") · 층수 · HP % · 무게 % (받치기 덜 올라감) · 낙하 % (천천히 떨어지는 무거운 탑) · 잔해 % (깼을 때만) | 6 · 200 · 200 · **65** (H-99) · 300 |

- **M9 높이 규칙 (H-95 — 줄인 안 · 점프력 · 경제 · 판정 그대로)**: 완벽 점프 최고점 = `min(점프 × perfect_height_mult, ceiling_y − 개미 키)` · **카메라 목표 = core 파생값** `camTarget = max(0, 머리 − follow_line)` (매 스텝 · follow_line 빈칸 = 0) — 과녁 자리 범위 · 탭 화면 → 월드 변환이 이 값을 씀 (view 카메라가 부드럽게 따라가도 판정은 core 값) · **신기록** = **점프마다 1번** (상승 → 낙하로 바뀌는 스텝) 그 점프의 머리 최고 높이 ≥ 기록 + `min_step` → 기록 = 그 높이 (정수화 = 1e-6 반올림) · `record` 이벤트 (높이 · 보너스) · 보너스 = wallet에 바로 · 기록은 세이브 `best_height` (선택 칸 · 옛 세이브 = 0) · 좌표계는 그대로 (y = 0 지면 · 1 = 전투 구역 높이 · 1 넘으면 화면 위)
- **M11 탑 규칙 (H-98 — "보너스 관문")**: `every_clears` 숫자일 때만 · 스테이지 마지막 건물을 깨 `destroyed ≥ toClear`이고 **이번이 N번째 클리어**면 (`clearsSinceTower + 1 ≥ every_clears`) 클리어 대신 → `towerWarn` (쉼 `wave_rest_s` 시작) → 쉼 뒤 **탑 1채 단독** (웨이브 크기 · 풀 뽑기 **난수 안 씀**) · 탑 = 그 스테이지 `stages.building_id` 행: HP = floor(HP × hp_pct ÷ 100) (층마다 M8 식) · 무게 × weight_pct ÷ 100 · 낙하 × fall_pct ÷ 100 · 잔해 = floor(잔해 × reward_pct ÷ 100) · `isBoss` = true · **깸** = 탑 잔해 (지금 운반 · 더미 길) → 스테이지 클리어 · **착지** = 데미지 = ceil(min(남은 HP, 기본 HP) × `landing_damage_coeff`) (**보통 건물 꽉 찬 HP만큼 상한**) → 살아 있으면 **착지 머무름 (`landed_linger_s`) 끝에** 스테이지 클리어 (탑 보너스 없음 · 착지가 보이게 — B 화면 확인) · 쓰러지면 지금 후퇴 · 재시작 그대로 · 셈 `clearsSinceTower` = 클리어마다 +1 · 탑이 끝난 클리어 = 0 · 후퇴 · 재시작 = 대기 탑 취소 (셈 그대로) · **세이브 안 함 [프로토만]** (새로고침 = 0부터 · Unity 때 세이브 칸 — H-98 ⑥) · 꺼진 채 (빈칸) = 지금 그대로
| stage.beyond_last_row | string | 표 끝 넘으면 처리 — `repeat_last`만 | repeat_last |
| input.strip_tap_slop_ratio · strip_tap_max_ms | float · int | 띠 탭 판정 (거리 · 시간) | 0.015 · 350 |
| input.strip_swipe_min_dy_ratio · strip_swipe_max_ms | float · int | 띠 아래 스와이프 판정 | 0.03 · 700 |
| input.nest_swipe_up_min_dy_ratio | float | 개미굴 위로 스와이프 → 복귀 | 0.05 |
| strip.worker_speed_ratio_per_s · worker_size_ratio · worker_gap_ratio | float | 일개미 속도 · 크기 · 간격 (연출) | 0.16 · 0.32 · 0.07 |
| strip.ambient_spawn_interval_s | float | 배경 행렬 간격 (연출). 배경 행렬은 재화 없음 · "+N" 팝업 없음 (H-17 질문 3) — 팝업 숫자 키 `ambient_carry_amount`는 M5 C에서 지움 | 1.6 |
| strip.debris_pieces · debris_pickup_s | int · float | 잔해 조각 수 · 집어가기까지 (기획서 §7 "0.3초") — **M7-E**: `economy.carry_ants` > 1이면 조각 수 = core `count` (view가 안 셈 — H-69) · 1이면 이 값 (지금 그대로) | 6 · 0.3 |
| strip.burrow_x_ratio | float | 굴 입구 위치 (띠 우측 끝 — H-01 #8) | 0.93 |
| strip.popup_rise_ratio · popup_duration_s | float | 운반 팝업 높이 · 시간 | 0.5 · 0.8 |
| economy.carry_delay_s | float | 파괴 → 재화 도착까지 (core 예약 — 평균 운반 시간: 날아감 1.0 + 집기 0.3 + 걷기 2.7초, M4 B에서 실제로 재서 맞춤) | 4.0 |
| economy.carry_ants | int (≥ 1) | **I-30** 건물 하나 잔해 R을 나르는 개미 수 K — 양 = `floor(R ÷ K)` · 나머지 = 마지막 개미 (합 = R) · **개미 한 마리 = `deposit` 한 번** (M10에서 그대로 넓힘 — I-31). **C 6** | 6 |
| economy.carry_interval_s | float (≥ 0) | **I-30** 개미 i (0 ~ K−1) 도착 = 파괴 + `carry_delay_s` + i × 이 값 (게임 초). **C 0.2** (측정: 0.1 · 0.2 · 0.4 = 8스테이지 25.8 · 25.8 · 25.9분 — 총액 · 경제 그대로) | 0.2 |
| economy.workers · carry_cap · trip_s | int? · int? · float? (3칸 다 / 다 빈칸) | **M10 (I-31 · H-92) 굴 앞 더미 · 일개미 왕복** — 기본 일개미 수 N (+ 숫자 강화) · 한 번에 드는 잔해 C · 왕복 시간 T (게임 초). **빈칸 = 지금 운반 길** (`carry_ants` · `carry_delay_s` · 간격 — 파괴마다 예약) · 채우면 아래 규칙 | **5 · 20 · 4** (C) |
| economy.start_debris | int | 새로 시작할 때 잔해 | 0 |
| economy.offline.max_hours | int? (1 ~ 48) | **M12 (I-37)** 오프라인으로 쌓이는 최대 시간 (시계 앞으로 돌리기 = 이 시간으로만 묶음 `[프로토만]` — Unity = 서버 시간) · **빈칸 = 끔** | **8** (M12 C) |
| economy.offline.min_away_s | int (≥ 0) | **M12** 이보다 짧게 비우면 아무것도 안 함 (새로고침 연타 · 팝업 남발 막음) | 60 [가정] |
| economy.offline.rate_pct | int (1 ~ 100) | **M12** 자동 수입 대비 % — 8시간 × 50% = 자동 1시간의 4배 (Q1) | 50 |
| economy.offline.carry_on | bool | **M12** 일개미 운반 상한 (I-37 ③) — 지갑 = 그동안 일개미가 나를 수 있던 만큼 · 나머지 = 굴 앞 더미 · FALSE = 전부 지갑 (Q2 — 지금 M10 값에선 오프라인 생산 < 운반 능력이라 안 걸림) | TRUE |

- **M10 더미 · 왕복 규칙 (H-92 — `economy.workers` 3칸이 채워졌을 때만)**: 파괴 → 보상 (연쇄 보너스 포함) → **굴 앞 더미 += 보상 (바로)** · 매 스텝 일개미 i = 0 … N−1 (**번호 순 · 난수 없음**): 쉬는 중 & 더미 > 0 → 짐 = `min(C, 더미)` · 더미 −= 짐 · 왕복 = `T × 100 ÷ 빠르기 %` → **왕복 절반 (굴 안 도착)** = `wallet += floor(짐 × 재화량 % ÷ 100)` · `deposit` (index = i · count = N — I-30 "+N" 그대로) → 왕복 끝 = 쉼 · N = 기본 + 숫자 강화 (산 순간 늘어남) · **더미 상한 없음 · 버리지 않음** (그림 크기만 상한) · 기절 · 후퇴 · 스테이지가 바뀌어도 그대로 · 오프라인 보상 = 자리만 (세이브 `pile` · 순수 함수 하나 — 이번엔 안 부름) → **M12에서 부름** (아래)
- **M12 오프라인 규칙 (I-37 · 대표 Q1 ~ Q5 추천대로 — `economy.offline.max_hours` 숫자일 때만)**: view가 비운 초 `away` = 지금 − 세이브 `saved_at` (ms ÷ 1000)를 재고 core는 초만 받음 (**core에 Date.now 없음**) · 끔 · `saved_at` 없음 (옛 세이브) · away < `min_away_s` = 아무것도 안 함 · **away < 0 (시계 뒤로) = 0 + `saved_at` = 지금으로 고쳐 저장** · 그 밖 → core 순수 함수 `offlineReward(cfg, 시작 값, away)`: 쓰는 초 = min(away, max_hours × 3600) (`capped` = 걸렸나) · 스테이지 = 세이브 스테이지 (도전 중 저장 = 도전 전 — 지금 저장 규칙) · **made = floor(쓰는 초 ÷ 60 × offline_per_min × rate_pct ÷ 100)** · carry_on → `offlineCarry(더미 + made, 쓰는 초, N, C, T, 빠르기 %, 재화량 %)` (N · C · T · % = 지금 `economy.workers` · `carry_cap` · `trip_s` + 강화 — M10 그대로) · 끔 → 전부 나름 · **지갑 += floor(나른 양 × 재화량 % ÷ 100)** · **더미 = 더미 + made − 나른 양 (버리지 않음)** · 정수화 = floor (made · 지갑 · 왕복 수) · 난수 안 씀 · **돌아온 순간 바로 넣고 바로 저장 (`saved_at` = 지금 — Q4)** → 팝업 [받기] = 연출만 (새로고침 · 자동 저장으로 두 번 받거나 잃지 않음) · **화면 숨김 (`visibilitychange`) = 저장 · 다시 보임 = 그동안을 오프라인으로 셈 (Q5 — 숨김 동안 게임 루프는 멈춤 → 두 번 셈 없음)** · 오프라인 = ×1 기준 (H-28) · 스테이지 진행 없음 · 탑 보너스 없음 · 탑 셈 · 체력 그대로 · 강화 다 산 시각은 기준에서 뺌 `[프로토만]` (Q1 — 프로토 강화 내용 = 자동 약 35분어치라 어떤 크기든 돌아오면 끝남 · Unity = 성장 길이 늘린 뒤 다시 맞춤)
| speed.levels | float[] | **M3-E** 배속 단계 — HUD 버튼을 누를 때마다 다음 (끝 → 처음). 첫 값 = 1 · 오름차순. **게임 시간만 빨라짐** (core는 dt만 받음 · 고정 스텝 그대로) · 고른 값은 브라우저 키 `crumble-ant.speed` (저장 형식 v1에 안 넣음 — H-28) | 1,1.5,2,3 |

### 3-4. `fx.xlsx` › fx_config → `fx_config.json` (키-값 · M2 타격 연출 — view만 읽음)
px = 1080폭 기준 (view가 프레임 폭에 비례해 줄임) · ms = 밀리초. 값은 기개발 제안 임시값 (폰 확인 뒤 조정 — H-10). "M1 값" = M1 view 상수를 옮긴 것 (H-10 ⑥-4)

| Column명 (key) | 데이터 타입 | 설명 | 예시 데이터 |
|---|---|---|---|
| hitstop.hit_ms · final_ms · max_ms | int | A 히트스톱 — 한 타 · 마지막 일격 · 겹칠 때 상한 | 40 · 90 · 120 |
| flash.alpha · flash.ms | float · int | B 건물 흰색 번쩍 세기 · 시간 | 0.7 · 80 |
| building_shake.px · ms | float · int | 건물 흔들림 (M1 값) | 10 · 90 |
| crack.steps | int | 금 단계 수 — HP 비율 (M1 값) | 6 |
| camera.hit_ms · hit_intensity | int · float | C 매 타격 화면 흔들림 | 60 · 0.002 |
| camera.final_ms · final_intensity | int · float | C 마지막 일격 · 파괴 흔들림 | 180 · 0.010 |
| camera.destroy_ms · destroy_intensity | int · float | C 끔일 때 파괴 흔들림 (M1 값) | 140 · 0.006 |
| combo.min_show · text_px · pop_scale · ms | int · float · float · int | D "N HIT!" — 최소 연타 · 크기 · 튕김 · 남는 시간 | 2 · 64 · 1.4 · 600 |
| damage.pop_scale · text_px · ms | float · float · int | 데미지 숫자 (M1 값) | 1.25 · 44 · 750 |
| arm.stretch | float | 팔 찌르기 늘어남 — E 끔일 때 (M1 값) | 1.35 |
| punch.stretch · fist_scale · ms | float · float · int | E 펀치 과장 늘어남 · 주먹 커짐 · 시간 (ms = M1 값) | 1.8 · 1.6 · 110 |
| hit_debris.count · speed_px · life_ms · size_px | int · float · int · float | F 타격 파편 · 먼지 | 5 · 420 · 300 · 14 |
| crumble_text.px · plate_alpha · stroke_px · ms | float · float · float · int | "와르르!" 크기 (M1) · 받침 판 · 테두리 · 시간 (M1) | 110 · 0.55 · 14 · 750 |
| sfx.volume · hit_hz · hit_ms · final_hz · final_ms · crumble_ms | float · float · int · float · int · int | G 임시 합성음 — 볼륨 · 타격음 · 마지막 일격 · 붕괴음 | 0.5 · 220 · 70 · 110 · 180 · 600 |
| sfx.combo_pitch_step · combo_pitch_max | float · int | G 연타마다 음 높이 증가 비율 · 상한 연타 | 0.04 · 8 |
| motion.blend_ms | int | **M3-C** 자세 단계가 바뀔 때 이어지는 시간 (63%에 닿는 시간) | 80 |
| motion.crouch.lead_s · body_drop · leg_fold_deg | float | 웅크림 — 자동 점프 전 지면 대기 마지막 몇 초 (core 점프 시각 그대로 — H-21 Q2) · 몸 낮춤 (개미 키) · 다리 벌림 | 0.15 · 0.06 · 30 |
| motion.launch.ms · stretch | int · float | 도약 몸 늘어남 (M1 점프 늘어남 값을 키로) | 140 · 1.12 |
| motion.rise.leg_tuck_deg · arm_gather | float | 상승 — 다리 모음 · 팔 기본 각도를 이만큼 위로 모음 (0 ~ 1) | 35 · 0.5 |
| motion.hang.leg_dangle_deg · sway_deg | float | 매달림 — 다리 늘어뜨림 · 몸 흔들림 | 10 · 3 |
| motion.fall.leg_spread_deg · arm_spread | float | 하강 — 다리 벌림 · 팔 벌림 (기본 각도 배율) | 25 · 1.2 |
| motion.land.squash · ms | float · int | 땅에 닿을 때 찌그러짐 (착지 피격 0.55보다 약하게) | 0.82 · 120 |
| motion.strike.span · pull_ratio · thrust_ratio | float | 공격 모션 길이 = **타격 간격 × span** · 당기기 · 내지르기 비율 (나머지 = 복귀, 합 ≤ 1) | 0.9 · 0.3 · 0.3 |
| motion.strike.pull_deg · weapon_spin_deg · min_pull_ms | float · float · int | 당기기 (바깥 아래로) · 내지르기 무기 회전 · 당기기가 이보다 짧으면 생략 | 20 · 25 · 16 |
| motion.strike.body_tilt_deg | float | 치는 쪽으로 몸통 반동 | 6 |
| motion.strike.art_stretch_max · art_thrust | float | **그림 모드** 팔 늘어남 상한 · 넘는 길이 중 팔 전체를 밀어내는 비율 (고무 팔 고침 — H-21 Q6) | 1.1 · 0.6 |
| motion.strong_scale | float | 강점프 모션 크기 | 1.4 |
| hitstop.hit_ratio_max | float | **M3-D** 일반 타격 히트스톱 ≤ 타격 간격 × 이 값 (공격속도가 빨라져도 리듬 유지 — H-27 Q3. 0.12초 간격 = 39.6ms · 공속 최대 0.067초 = 22ms) | 0.33 |
| finisher.every | int | **M3-D A** 4연타 마무리 — core `combo`가 이 값의 배수 (마지막 일격 제외 — 마지막 일격이 이김, H-27 Q1 · Q2) | 4 |
| finisher.hitstop_ms · camera_ms · camera_intensity | int · int · float | 마무리 히트스톱 (일반 40 · 마지막 90 사이) · 화면 흔들림 (M1 파괴 세기) | 70 · 120 · 0.006 |
| finisher.stretch_mult · star_scale | float | 마무리 팔 늘어남 · 충격 별 크기 배율 | 1.2 · 1.8 |
| finisher.chunk_count · chunk_px | int · float | 마무리 · 마지막 일격 큰 조각 (1080폭 기준) | 2 · 56 |
| finisher.sfx_hz · sfx_ms | float · int | 마무리 효과음 "쾅" (일반 220Hz · 70ms보다 낮고 길게) | 150 · 140 |
| impact.star_px · inner_ratio · points · ms | float · float · int · int | **M3-D B** 충격 별 (무기 끝 x · 건물 밑면 y — H-27 Q4) | 70 · 0.45 · 8 · 140 |
| speed_fx.light_from · hit_sfx_every | float · int | **M3-E** 배속 ≥ light_from이면 가벼운 연출 — 일반 타격 히트스톱 · 매 타격 흔들림 끔 (마무리 · 마지막 일격만, 길이 ÷ 배속) · 일반 타격음 hit_sfx_every타에 1번 (H-28 ② · 질문 2) | 2 · 3 |
| motion.strike.min_wall_ms | int | **M3-E** 공격 모션 최소 길이 (벽시계 · 60fps 2프레임) — ×3 · 공속 최대에서도 보이게 (같은 팔은 4타마다라 안 겹침) | 33 |
| final_ring.px · ms | float · int | **M6** 마지막 일격 충격파 링 (`art_config.ring_file`) — 다 퍼진 지름 (1080폭) · 시간. 별(140ms)보다 길고 "와르르!"(750ms)보다 짧게 [가정] | 520 · 280 |
| destroy_dust.count · px · spread_px · ms | int · float · float · int | **M6** 파괴 먼지 (`art_config.dust_file`) — 수 · 크기 · 퍼지는 거리 · 시간 [가정] | 3 · 240 · 160 · 500 |
| debris_img.size_mult · flip_ratio | float | **M6** 파편 그림 = 도형 조각 크기 × size_mult (그림 둘레가 투명해서) · 좌우 뒤집기 비율. 회전 · 크기 흔들림 · 움직임은 지금 도형 조각 값 그대로 (H-42 Q5 · 반복 티 줄이기) | 1.6 · 0.5 |
| target.px · timing.ring_px · perfect.text_px | float | **M7** 과녁 지름 (1080폭 — 720폭 96px) · 타이밍 원 시작 지름 · "PERFECT!" 글자 크기 [가정] | 144 · 260 · 110 |
| ring.px · ring.flash_ms | float · int | **I-24** 줄어드는 링 시작 지름 (1080폭) · 기회 순간 개미 반짝 [가정] | 340 · 200 |
| ring.body_px · ring.hint_count | float · int | **I-26** 링이 줄어들어 닿는 개미 몸 원 지름 (1080폭) · 겹침 때 "탭!"을 보여 줄 횟수 (이 브라우저 처음 N번) [가정] | 220 · 3 |
| defend.target_px · pop_scale · pop_ms · blink_ms | float · float · int · int | **M7-E (H-66)** 받치기 과녁 지름 (1080폭 — 144에서 키움 · 후보 180 · 200) · 들어올 때 튀어나옴 배율 → 1 · 시간 · 수명 마지막 깜빡 (실제 ms) | 180 · 1.4 · 120 · 200 [가정] |
| defend.hitstop_ms · shake_px · shake_ms · chain_grow | int · float · int · float | **M7-E** 받치기 탭 히트스톱 (core 시계 멈춤 — 결과 그대로) · 흔들림 · 체인 순서마다 글자 · 흔들림 + 비율 (그림만 · core 감쇠 그대로) | 30 · 6 · 120 · 0.25 [가정] |
| defend.text_px · arm_deg · pose_ms · dust_count | float · float · int · int | **M7-E** "버텨!" 크기 · 팔 위로 미는 자세 (파츠 회전 °) · 유지 · 먼지 조각 수 | 72 · 30 · 180 · 6 [가정] |
| defend.miss_drop_px · miss_ms · auto_scale | float · int · float | **M7-E** 놓침 = 건물이 툭 내려앉는 흔들림 (그림만) · 시간 · 자동 받치기 연출 배율 (글자 없음 · 먼지만) | 10 · 160 · 0.5 [가정] |
| ring.plate_alpha | float (0 ~ 1) | **M7-E (H-66 메모)** 링 뒤 진한 받침 — 밝은 하늘 위 노랑 링 대비 (L-05) | 0.45 [가정] |
| defend.lift_ms · recoil_squash · recoil_ms · hint_count | int · float · int · int | **M7-E C (I-32 · H-72)** 받친 건물이 올라가는 그림 시간 (ease-out — core는 바로) · 개미 반동 찌그러짐 세로 배율 (가로 = 2 − 값) · 돌아오는 시간 · 받쳐! 손가락 안내 + "눌러!" 횟수 (이 브라우저에서 처음 N번). 키가 없으면 바로 · 찌그러짐 없음 · 안내 없음 | 250 · 0.7 · 180 · 3 [가정] |
| targets_x1.toast_ms | int (> 0) | **H-76** "과녁은 ×1에서만" 토스트 머무는 시간 (나타남 0.12 · 사라짐 0.3초는 토스트 그대로) | 1500 |
| floor_break.drop_ms · camera_ms · camera_intensity · chunk_count | int · int · float · int | **M8 (H-62) → M8-D (H-85)** 층 깨짐 — 위층이 한 칸 내려오는 시간 (Quad.easeIn → 털썩 · 그림만) · 흔들림 시간 · **1층 기준 세기 (× 층 세기)** · 판이 바닥에 닿을 때 파편 수 (일개미 안 주워 감) · 지붕 = 지금 파괴 연출 | 110 · 120 · 0.005 · 6 [가정] (M8 120 · 90 · 0.005 · 4) |
| floor_break.hitstop_ms · scale_per_floor | int · float | **M8-D** 층 깨짐 히트스톱 (1층 기준 · **배속 상관없이** · `hitstop.max_ms` 상한) · 층 세기 = `1 + scale_per_floor × (깨진 층 − 1)` → 흔들림 · 히트스톱 · 판 벌어짐에 곱함. **가장 센 층 (stage_pool 최대 층수 − 1) < 파괴 — 흔들림 < `camera.final_intensity` · 히트스톱 < `hitstop.final_ms` (data:check)** · 지금 4층 → 3층 ×1.6 = 0.008 · 80ms | 50 · 0.3 [가정] |
| floor_break.slab_spread_px · slab_spin_deg · slab_fall_ms | float · float · int | **M8-D** 깨진 층 = 판 2조각 (그 층 그림 좌 · 우 반) — 벌어짐 (1080폭 · × 세기) · 바깥 회전 (도) · 바닥까지 시간 (닿으면 파편 `chunk_count` · 먼지) | 140 · 28 · 480 [가정] |
| floor_break.squash · squash_ms · bounce_px · bounce_ms | float · int · float · int | **M8-D** 털썩 — 위층이 내려앉은 뒤 건물 세로 눌림 비율 (가로는 반대로 · 밑면 기준) · 시간 · 살짝 튐 높이 (1080폭) · 시간 — 그림만 (core 밑면 그대로 · `push`와 같은 방식) | 0.86 · 80 · 22 · 160 [가정] |
| floor_break.dust_count · dust_px | int · float | **M8-D** 층 이음매 먼지 (`art_config.dust_file` 재사용) — 수 · 크기 (1080폭) | 3 · 150 [가정] |
| floor_break.pip_flash_ms · pip_pop_scale | int · float | **M8-D** 층 깨짐 표시 = HP 바 층 칸 — 잃은 칸 번쩍 · 튀어나옴 배율 · 시간 (H-85 ① — 글자 = `ui_strings fx.floor_break`가 있을 때만 · **지금 없음** · "와르르!"는 지붕만) | 260 · 1.8 [가정] |
| floor_break.crack_at_pct · crack_lines | int[] (1 ~ 99 · 내림차순) · int | **M8-D** 층 금 — 지금 맞는 층 HP %가 이 값 이하면 한 단계씩 (50 → 1단계 · 25 → 2단계) · 단계마다 금 줄 수 · **그 층 묶음 안에 그림** (층과 같이 흔들리고 떨어짐) · 1층 건물 = `crack.steps` 그대로 | 50,25 · 3 [가정] |
| pile.min_px · max_px · full_at | float · float · int | **M10 (H-92)** 굴 앞 더미 그림 폭 — 조금 · 상한 (1080폭) · 이 양이면 상한 (사이 = 로그 비율 · 더미 양은 상한 없음) | 60 · 230 · 3000 [가정] |
| worker.load_px | float | **M10** 일개미가 든 짐 (잔해 조각) 크기 (1080폭) | 26 [가정] |
| nest.dot_px · dot_pile | float · int | **M10** [굴] 버튼 점 지름 · 점을 켜는 더미 양 (또는 일개미 강화를 살 수 있을 때) | 22 · 300 [가정] |
| camera.follow_ms · down_ms · fast_lock_from · far_alpha | int · int · float · float | **M9 (H-95)** 카메라가 core 목표 높이로 올라가는 · 내려오는 시간 (그림만 · ease) · 배속이 이 값 이상이면 매달림 높이에서만 (오르내림 안 따라감 — 어지러움) · 띠 위 "먼 땅" 진하기 | 180 · 420 · 2 · 0.55 [가정] |
| record.line_alpha · text_px · ms | float · float · int | **M9** 최고 높이 선 (점선 · 월드 y) 진하기 · "신기록!" 글자 크기 (받침 + 테두리) · 시간 | 0.7 · 110 · 900 [가정] |
| height.text_px · meters_per_unit | float · float | **M9** 높이 표시 글자 크기 · m 환산 (머리 높이 × 이 값) | 44 · 10 [가정] |
| tower.height_mult · draw_w | float · float | **M11 (H-98)** 탑 그림 높이 = 건물 키 × 이 값 · 폭 배율 (그림만 · core 판정 = 밑면 · 판정 폭 그대로) | 2.5 · 1.5 [가정] |
| tower.warn_px · warn_ms · peek_ms · peek_hold_ms | float · int · int · int | **M11** "탑이 온다!" 크기 · 시간 · 올려다보기 (카메라가 탑 꼭대기까지 오르내리는 시간 · 꼭대기에서 멈춤 — ×`camera.fast_lock_from` 이상 = 안 함) | 130 · 1400 · 700 · 500 [가정] |
| tower.break_px · break_ms · break_shake_ms · break_shake_intensity | float · int · int · float | **M11** "탑 와르르!" 크기 · 시간 · 흔들림 | 150 · 1200 · 420 · 0.018 [가정] |
| offline.popup_ms · count_ms · pour_ms | int · int · int | **M12 (I-37)** "자리 비운 동안" 팝업 열림 · [받기] 뒤 지갑 숫자 올라감 · 굴 앞 더미로 쏟아짐 (더미 + 있을 때만) | 400 · 900 · 700 [가정] |
| wave.warn_px · warn_ms | float · int | **M8-W (H-88)** 웨이브 시작 (2채 이상) "우르르!" 글자 크기 (1080폭 · 받침 + 테두리) · 시간 | 120 · 900 [가정] |
| wave.chain_px · chain_grow · chain_ms | float · float · int | **M8-W** "와르르 ×N" (연쇄 2부터) 글자 크기 · 연쇄 하나마다 + 비율 · 시간 | 96 · 0.12 · 800 [가정] |
| wave.vanish_ms · more_px | int · float | **M8-W** 착지로 웨이브 끝 — 위 건물이 흩어지며 사라지는 시간 · 위쪽 "▲ +N" (화면 밖 줄 건물 수) 글자 크기 | 450 · 56 [가정] |
| impact.push_px · push_ms | float · int | 건물 **그림만** 위로 밀렸다 돌아옴 (core 건물 y 그대로 · 히트스톱 중에도 진행 — H-27 Q5). 마무리 = × star_scale | 8 · 90 |

### 3-5. `art.xlsx` → 아트 배치 (M3 — view만 읽음 · 규격과 맞추는 법 = `docs/art.md`)
pivot · socket · grip = `art/game` 납품본 측정값 · draw_h · anchor · angle = [가정] M1 도형 비율 (`docs/art.md` §6)

| 파일 · 시트 | Column명 | 데이터 타입 | 설명 | 예시 데이터 |
|---|---|---|---|---|
| art_config (키-값) | skin_id · enabled | string · bool | 지금 스킨 · 그림으로 그리기 | black · TRUE |
| | draw_scale · draw_scale_max · weapon_scale · weapon_scale_max | float | 그림 배율 · [ART] 슬라이더 상한 (판정 크기는 그대로 — H-12 Q1). 기본값 = 대표 폰 확인 (H-22) | 1.5 · 2.5 · 1.3 · 2.0 |
| | head_scale | float | 머리만 따로 배율 (목 기준) — 표정 가독성 (H-22). 390pt 폰에서 머리 높이 45 → 58pt | 1.3 |
| | impact_file? | string (빈칸 = 도형 별) | **M3-D** 충격 별 그림 (`art/game/` 안 파일 이름 — `env/impact.png`) — **M6 C부터 impact.png** | impact.png |
| | defend_target_file? · defend_ring_file? · defend_hit_file? | string (빈칸 = 도형) | **M7-E (H-72 · 아트 #96)** 받쳐! 과녁 버튼 · 남은 시간 링 (1 → 0.8로 줄어듦) · 맞힘 번쩍 — `art/game/ui/` 게임용 사본은 **아트 PR로 따로** · 파일이 없으면 노랑 도형 (검증 = 경고만) | target_defend.png · target_defend_ring.png · target_defend_hit.png |
| | env_enabled | bool | **M6** 건물 · 하늘 · 띠 · 파괴 이펙트를 그림으로 (A · B = FALSE 꺼진 채 → **C = TRUE**). [ART]에서 끄거나 파일 없음 = 도형. 켬이면 그림 약 6.9MB를 시작할 때 읽음 [프로토만] — 첫 화면 0.9 → 3.5초 (20Mbps · 60ms 측정) | TRUE |
| | sky_file? · strip_file? | string | 하늘 (전체 화면 9:19.5) · 지면/굴 띠 (1440×312) — `art/game/env/` · 빈칸 = 도형 | sky.png · ground_strip.png |
| | strip_ground_ratio | float | 띠 그림 풀 윗선 높이 ÷ 그림 높이 — 이 선 = 지면(groundY). 위 = 덤불 (건물 · 개미 뒤) · 아래 = 땅 (일개미 층) | 0.24 |
| | strip_popup_y? | float | **H-49** 그림 켬일 때 굴 입구 "+N" 높이 = 굴 입구 가운데 ÷ 띠 그림 높이 (잼 71 ~ 123px / 312) — 일개미 줄은 그대로 · 비우거나 그림 끔 = 일개미 줄 위 | 0.31 |
| | strip_burrow_x | float | 띠 그림 굴 입구 가운데 — **그림 켬일 때만** 일개미 도착점 · "+N" 자리 (끄면 `strip.burrow_x_ratio` 0.93) | 0.887 |
| | ring_file? · dust_file? · debris_file? | string | 마지막 일격 링 · 파괴 먼지 · 공용 파편 (`art/game/fx/`) — 빈칸 = 그 연출 없음 / 도형 조각 | shock_ring.png · dust.png · debris.png |
| | hit_face_ms | int | 착지 피격 표정 시간 — 짓눌림 0.26초 + 건물이 깔고 남는 0.6초 동안 보이게 | 900 |
| ant_parts (표) | skin_id · part_id | string (PK 둘) | 스킨 + 파츠 (body · head_normal · head_hit · head_down · arm · leg) | black · arm |
| | file | string | `ant_<skin>_<part>.png` (art/game/ant/) | ant_black_arm.png |
| | pivot_x · pivot_y · socket_x? · socket_y? · draw_h | float | 그림 안 점 (0 ~ 1) · 팔만 손 · 그림 높이 (개미 키 기준) | 0.479 · 0.938 · 0.51 · 0.073 · 0.36 |
| ant_mounts (표) | mount_id | string (PK) | leg_l · leg_r · arm_1 ~ arm_4 · body · head | arm_1 |
| | part_id | string (FK → ant_parts) | 붙일 파츠 (머리 = head_normal, 표정은 head_ 이름으로 바꿈) | arm |
| | anchor_x · anchor_y · angle_deg · layer · mirror | float · float · float · int · bool | 개미 기준 자리 · 기본 각도 · 그리는 순서 · 좌우 반전 | -0.181 · 0.475 · -35 · 30 · TRUE |
| weapons (표) | weapon_id | string (PK) | club · drill · flail · hammer · mace · mallet · pickaxe · wrench | hammer |
| | name · file | string | 한글 이름 (`art/game/weapons/README.md`) · `weapon_<id>.png` | 망치 · weapon_hammer.png |
| | grip_x · grip_y · scale · angle_deg | float | 손잡이 점 · 그림 높이 (개미 키 기준) · 손에서의 각도 | 0.496 · 0.887 · 0.5 · 0 |
| ant_loadout (표) | slot · weapon_id? | int (PK) · string (FK → weapons, 빈칸 = 맨주먹) | 팔 슬롯 1 ~ 4 장착 (외형만) | 1 · hammer |
| building_art (표 · M6) | art_id | string (PK) | 건물 그림 + 색 조합 — `buildings.art_id`가 가리킴 | townhall_b |
| | file | string | `building_<이름>.png` (`art/game/buildings/`) | building_townhall.png |
| | pivot_y | float | 밑면 y (0 ~ 1 · 기준점 x = 가운데). **그림 밑면 = core 건물 밑면** (치는 곳 · 깔리는 곳) — `npm run art:pivots` | 0.996 |
| | draw_w | float | 그림 폭 ÷ 건물 폭 (`width_ratio`) · 세로는 비율대로 (위로 341 ~ 387px — 판정은 밑면만이라 결과 그대로, H-42 Q3) | 1.0 |
| | tint? · debris_file? | string | 곱하기 색 `#rrggbb` (같은 그림 다시 쓸 때) · 건물별 파편 `debris_<이름>.png` (`art/game/fx/building_debris/` — 빈칸 = 공용 debris_file) | #b8c4ff · debris_office.png |
| | cut_roof_ratio | float (0 ~ 0.9] | **M8 자르기** — 층 조각 파일이 없을 때 그림 1장을 층수만큼 가로로 나눔 · 지붕 칸 = 그림 높이 × 이 값 · 나머지를 아래층들이 같게 (그림 1장 높이 고정) | 0.35 [가정] |
| | floor_base_file? · floor_mid_file? · floor_roof_file? | string (3칸 다 / 다 빈칸) | **M8 쌓기 (F-09)** — `art/game/buildings/floors/` 조각 · 1층 + 중간 × (N − 2) + 지붕 → **층수만큼 키가 커짐** (720폭 그림 기준 1층 230 · 중간 230 · 지붕 362px — 3층 = 822 · 6층 = 1,512) · 다 비우면 자르기 · 키 큰 건물 HUD 가림 [프로토만] | house: `house_floor_base.png` · `house_floor_mid.png` · `house_floor_roof.png` |
| | floor_debris_file? | string | **M8-D 층 깨짐 파편 (H-85 ⑥)** — 벽 조각 `debris_<이름>.png` (`art/game/fx/building_debris/`) · 층 깨짐 판이 바닥에 닿을 때 · 빈칸 = `debris_file` · **지붕 깨짐 (destroy) = `debris_file` 그대로** (벽 조각은 지붕 모양이 아니라서 층 깨짐에 지붕이 떨어지는 느낌이 없음) | house: `debris_house_wall.png` (#121) · 나머지 빈칸 |

### 3-6. `upgrades.xlsx` › upgrades → `upgrades.json` (표 · M4 — core가 읽음)
| Column명 | 데이터 타입 | 설명 | 예시 데이터 |
|---|---|---|---|
| upgrade_id | string (PK) | 강화 ID | attack_power |
| name | string | 카드 이름 | 공격력 |
| stat | enum (attack_power · attack_speed · jump_power · move_speed · **max_hp · push_power · auto_defend** · **worker_count · worker_speed · worker_yield**) | 바꾸는 값 — 코드가 아는 것만 · 앞 4종 = 각 1행 필수 (H-17 질문 5) · **M7-E 3종 = 있으면 1행** (H-67 · I-28) | attack_power |
| per_level_pct | int (> 0 · 고정값 stat은 0) | Lv당 +% (합산) | 10 |
| per_level_add | int (≥ 0) | **M7-E (H-67)** Lv당 +고정값 (합산) — `max_hp` (HP) · `auto_defend` (%p)만 > 0 · 이 둘은 `per_level_pct` 0 · 나머지 stat = 0 (검증) | 0 |
| max_level | int (≥ 1) | 최대 Lv | 20 |
| cost_base | int (≥ 1) | Lv 0 → 1 비용 (잔해) | 60 |
| cost_growth_pct | int (≥ 100) | 다음 Lv 비용 배율 % | 130 |
| sort | int | 카드 순서 (중복 불가) | 1 |

- 효과 % = `100 + per_level_pct × Lv` (정수). 비용 = 정수 반복: Lv 0 → 1 = `cost_base`, 다음 = `floor(이전 × cost_growth_pct / 100)` (H-17 질문 4 — `pow` 실수 계산은 JS · C# 경계값이 다를 수 있음)

| stat | 바뀌는 값 | 계산 (정수화) | 한계 (검증) |
|---|---|---|---|
| attack_power | `battle.arm_damage` (4슬롯 공통) | `floor(기본 × % / 100)` | — |
| attack_speed | `battle.strike_interval_s` | `기본 × 100 / %` | 최대 Lv 간격 ≥ `battle.strike_interval_min_s` |
| jump_power | `battle.jump.height_ratio` | `기본 × % / 100` | 최대 Lv에서 강점프 최고점 + 개미 키 ≤ 1.0 (전투 구역 맨 위) |
| move_speed | **하강 속도만** (`jump.speed_ratio_per_s` — 상승 · 매달려 치는 시간은 그대로, I-13) | `기본 × % / 100` | — |
| **max_hp** (M7-E) | `battle.ant.max_hp` | 기본 + `per_level_add` × Lv (정수) | 구매 = 늘어난 만큼 HP 채움 · 기절 중 = 최대만 (H-67) |
| **push_power** (M7-E) | 받치는 힘 (`battle.defend.push_power`) | `push_power × % / 100` (lift 식 — §3-3) | — |
| **auto_defend** (M7-E) | 자동 받치기 % (`battle.defend.auto_pct`) | 기본 + `per_level_add` × Lv (정수 %) | 최대 Lv ≤ 100% (검증) |
| **worker_count** (M10) | 일개미 수 (`economy.workers`) | 기본 + `per_level_add` × Lv (정수 마리) | 더미 켬일 때만 효과 |
| **worker_speed** (M10) | 일개미 왕복 (`economy.trip_s`) | `T × 100 ÷ %` (빠르기 % — 왕복이 짧아짐) | 더미 켬일 때만 |
| **worker_yield** (M10) | 일개미가 굴에 넣는 양 | `floor(짐 × % ÷ 100)` (deposit 때) | 더미 켬일 때만 |

- **M7-E 3종 행 = C에서 넣음** (A에 넣으면 B 코드 전에 세이브 · 강화 패널이 바뀜 — H-70): 체력 +10 × 7 (60 · 135% — H-67) · 받치는 힘 +8% × 10 (70 · 135%) · 자동 받치기 +3%p × 10 (80 · 140% — 쓸기: 160 · 320이면 자동 stage 8 24.6 ~ 38.2분으로 느려짐) · 패널 = 7줄 한 목록 · 5줄 넘으면 스크롤. 세이브에 없는 키 = Lv 0 → 형식 v1 그대로 · **단일 강화 퇴보 0건** (`--upgrades`)
- **M10 일개미 3종 행 = C에서 넣음** (A에 넣으면 전투 강화 패널 · 자동 구매가 바뀜 — H-70 · H-92) · 자리 = **개미굴 화면** (전투 강화 패널 7줄 그대로) · **C (H-92 ⑤ 늦은 Lv 쓸기 뒤)** = 숫자 +1 × **10** (100 · 155%) · 빠르기 +10% × **10** (90 · 155%) · 재화량 +12% × 5 (100 · 160%) — 쓸기 (60분 · 시드 5개 · 자동 두 정책 + 손):

| 일개미 강화 (Lv · 첫 비용 · 증가율 %) | 자동 st 8 (싼 / 공격) | 가장 느린 시드 | 손 ÷ 자동 | 맞으며 깬 판 자동 / 손 | 후퇴 자동 / 손 | **강화 다 산 시각** 싼 / 공격 / 손 | 더미 최대 자동 / 손 | 더미 ≥ 300 시간 자동 / 손 | 더미 300 처음 (시드 5개) |
|---|---|---|---|---|---|---|---|---|---|
| 끔 (M8-W C) | 22.4 / 23.9 | 26.5 | 2.8배 | 70 / 11% | 24.6 / 5.8 | 32.1 / 32.5 / 18.6분 | — | — | — |
| 숫자 5 · 빠르기 5 (150) · 재화 5 (160) — 계획 시작 값 | 22.4 / 24.5 | 27.6 | 2.2배 | 68 / 10% | 22.6 / 7.4 | 27.5 / 29.3 / 18.0분 | 1,202 / 781 | 6.2 / 5.2분 | 6 · 7 · 10 · 7 · 11 |
| 숫자 8 · 빠르기 8 (150) | 24.4 / 24.9 | 28.4 | 2.2배 | 71 / 11% | 26.0 / 8.0 | 31.2 / 32.8 / 20.3분 | 424 / 407 | 0.3 / 0.2분 | 6 · 10 · 7 · 7 · 8 |
| 숫자 8 · 빠르기 8 (160) · 재화 6 (170) | 25.2 / 25.3 | 29.2 | 2.6배 | 68 / 10% | 26.4 / 7.6 | 32.7 / 33.0 / 19.7분 | 443 / 445 | 0.3 / 0.3분 | 10 · 7 · 7 · 10 · 7 |
| **숫자 10 · 빠르기 10 (155) · 재화 5 (160) — C** | **24.1 / 22.8** | **27.0** | 2.8배 | 72 / 10% | 25.4 / 6.4 | **36.8 / 35.1 / 20.8분** | 372 / 434 | 0.1 / 0.2분 | 7 · 8 · 7 · 11 · 6 |
| 숫자 7 · 빠르기 7 (165) · 재화 7 (175) | 25.6 / 23.7 | 28.7 | 2.7배 | 70 / 11% | 26.6 / 6.4 | 33.1 / 32.4 / 19.3분 | 490 / 508 | 0.8 / 0.4분 | 8 · 8 · 7 · 9 · 8 |

  (공식 `--defend --seeds 5` C = 자동 24.1 (21.8 ~ 27.0) / 22.8 (19.9 ~ 26.9)분 · 손 9.8분 · 손 ÷ 자동 2.5배 · **맞으며 깬 판 손 9 (6 ~ 14)%** · 자동 72% · 후퇴 자동 25.4 / 손 7.2 · 체인 셋째 74% — 계획 시작 값도 공식 손 9% (6 ~ 13) · 쓸기 하네스와 손 모델 난수 차례가 달라 ±1) · **늦은 Lv = 강화 다 산 시각이 다시 늘어남 (자동 27.5 → 36.8분)** 대신 일개미가 많아져 **더미 ≥ 300 시간이 6분 → 0.1 ~ 0.2분** (웨이브 때 잠깐 쌓였다 빠짐) · 강화 없이 더미만 = 계속 막힘 (계획 측정) · `--upgrades` 단일 강화 퇴보 0건 (H-82 · 비교 546곳)

| upgrade_id | per_level_pct · max_level | cost_base · cost_growth_pct (M5-D — 괄호 = M4) | 근거 (지시함 #3 M4 계획 ⑤ 측정) |
|---|---|---|---|
| attack_power 공격력 | 10 · 20 (×3.0) | 60 · **126** (M4 60 · 130) | 데미지 10 → 30 (Lv당 +1). 첫 건물 보상 60 = 첫 강화 바로 |
| attack_speed 공격속도 | 8 · 10 (×1.8) | **70 · 135** (M4 90 · 135) | 간격 0.120 → 0.067초 · 히트스톱 벽시계 지연 최대 +10.6% |
| jump_power 점프력 | **12 · 3 (×1.36)** (M4 5 · 7) | **65 · 138** (M4 80 · 145) | 천장 ×1.384 바로 아래 · **H-41**: 5%/Lv는 Lv3 (+15%)이 "매달림 타수가 한 계단 내려가는 구간" (+14 ~ 20%)에 걸려 퇴보 → +12 · 24 · 36%로 그 구간을 건너뜀 |
| move_speed 이동속도 | 5 · 6 (×1.3) | **65 · 138** (80 · 145) | 효과가 약해서 Lv 짧게 |
- 측정 (자동만 · 가장 싼 것부터 · 이동속도 하강만): 스테이지 3 = 1.4분 · 5 = 7.9분 · 8 = 22.4분 (구매 순서에 따라 8스테이지 약 20 ~ 35분) · 강점프 연타 = 8스테이지 3.5분 — 값은 임시, 폰 확인 뒤 조정
- **M5 C 도움닫기 0.5 켠 뒤** (`npm run measure -- --upgrades`): 자동만 스테이지 3 / 5 / 8 = 1.5 / **11.5** / **34.7분** (끔 1.4 / 7.9 / 23.1 · 0.3이면 1.5 / 2.7 / 29.2) · 강점프 연타 3.4분 그대로 (탭 = skip) · 60분 번 잔해 99,520 → 67,870 · 단일 강화 퇴보 1건 (jump_power Lv3 · 스테이지 3 자동 100% → 0%)
- **M5-D 비용 낮춘 뒤 (H-40 — 점프력 5%/Lv 때)** (I-21 · 도움닫기 0.5 그대로): 자동만 스테이지 3 / 5 / 8 = 1.5 / 8.7 / **21.9분** (목표 M4 23.1분 ± 15%) · 강점프 연타 3.3분 · 첫 강화 13초 (60) · 60분 번 잔해 92,350 · 비용 ±2%p를 바꿔도 8스테이지 21.3 ~ 25.2분 (구매 순서에 민감해서 가운데 값으로 고름) · **점프력 Lv3 퇴보 1건은 비용과 무관** (점프 높이 +14 ~ +20%에서 스테이지 3 자동 타수가 10 → 9) — 점프력 효과 안은 지시함 #3 `[계획 먼저]`
- **M5-D 점프력 A안 뒤 (H-41 — 지금 값)**: 자동만 스테이지 3 / 5 / 6 / 8 = 1.4 / **2.7** / 8.6 / **22.7분** · 강점프 연타 3.1분 · 60분 번 잔해 93,340 · **단일 강화 퇴보 0건**. 스테이지 5가 M4 (7.9분)보다 빨라짐 — 점프력 Lv1 한 번에 +12%라 (기록만). 옛 세이브 점프력 Lv 4 ~ 7 = 읽을 때 3 (재화는 돌려주지 않음 [프로토만])
- **단일 강화 퇴보 검사 (H-82 — M8 뒤 기준)**: `--upgrades` 마지막 줄 = 강화 하나만 Lv 0 ~ max · 스테이지 3 ~ 8 · **건물 100채 × 시드 5개 (`rng_seed` · 7 · 12345 · 99 · 4242) 평균 파괴율** — 앞 Lv보다 **3%p 넘게** 내려갈 때만 퇴보 (층 건물 · 흔들기 · 연달아가 켜진 뒤 20채 · 시드 1개는 ±1 ~ 2채 흔들림이 퇴보로 잡힘)

### 3-7. `ui_strings.xlsx` › ui_strings → `ui_strings.json` (키-값, 전부 string)
| Column명 (key) | 데이터 타입 | 설명 | 예시 데이터 |
|---|---|---|---|
| hud.stage · hud.hp · hud.auto_on · hud.auto_off | string | HUD | `STAGE {n}` · `HP` · `자동 진행 ON ▶` · `자동 진행 OFF ■` |
| challenge.title · challenge.sub | string | [도전] 버튼 | `도전!` · `스테이지 {n}` |
| toast.advance · retreat · restart · challenge · breakthrough · menu_wip | string | 토스트 | `후퇴… 스테이지 {n} 반복 · 자동 진행 OFF` |
| menu.upgrade · equip · nest · shop | string | 하단 메뉴 | 강화 · 장비 · 굴 · 상점 |
| fx.crumble · fx.combo · ant.down | string | 파괴 · 연타 카운트 (M2 D) · 기절 글자 | `와르르!` · `{n} HIT!` · `@ @ 기절!` |
| nest.title · nest.sub · nest.back | string | 개미굴 화면 (M10: 더미 켬이면 `nest.sub` 대신 일개미 강화) | 개미굴 · … · `▲ 전투로` |
| nest.workers_title · nest.pile · nest.workers | string | **M10 (H-92)** 개미굴 화면 일개미 칸 제목 · 더미 양 ({n}) · 지금 일개미 ({n} 마리 · {s} 왕복 초 · {c} 한 번에) | `일개미` · `굴 앞 잔해 {n}` · `일개미 {n}마리 · 왕복 {s}초 · 한 번에 {c}` |
| hud.debris | string | HUD 보유 잔해 (M4) | `잔해 {n}` |
| hud.speed | string | **M3-E** 배속 버튼 | `×{n}` |
| fx.perfect · fx.timing_ok | string | **M7** 과녁 묶음 다 맞힘 · 타이밍 강점프 성공 | `PERFECT!` · `타이밍!` |
| fx.timing_perfect · timing_good · timing_early | string | **I-24** 링 등급 — **H-64 C "완벽 점프!" · "점프!"** (H-61 · 과녁 묶음 "PERFECT!"와 안 겹치게) | `완벽 점프!` · `점프!` · `헛발!` |
| fx.timing_hint · timing_alert | string | **I-26** 겹침 안내 · 기회 예고 (개미 머리 위) | `탭!` · `!` |
| fx.defend_target · defend_hold · defend_miss · chain_count | string | **M7-E (H-66)** 받치기 과녁 글자 (↑ 화살표 + 손바닥은 도형) · 맞힘 · 놓침 · 체인 칸 (`{n}` 순서 · `{m}` 최대) | `받쳐!` · `버텨!` · `놓침` · `{n} / {m}` |
| fx.defend_tap · hud.targets_x1 | string | **M7-E C (H-72)** 받쳐! 손가락 안내 · 배속 > `targets.max_speed`일 때 배속 버튼 아래 안내 (H-64 "안내 안 만듦" 바뀜 — 대표 폰: 저장된 배속 때문에 과녁을 못 봄) | `눌러!` · `과녁 ×1` |
| toast.targets_x1 | string | **H-76** 배속이 `targets.max_speed`를 넘는 순간 · 처음 켤 때 (저장된 배속) 전투 구역 위쪽 토스트 (작은 "과녁 ×1"은 그대로) | `과녁은 ×1에서만` |
| fx.wave_warn · fx.wave_chain · fx.wave_more | string | **M8-W (H-88)** 웨이브 시작 경고 · 연쇄 ({n} = 연쇄 수 · 2부터) · 화면 위 남은 줄 건물 수 | `우르르!` · `와르르 ×{n}` · `▲ +{n}` |
| upgrade.title · level · max · short · close | string | 강화 패널 | 강화 · `Lv {n} / {max}` · MAX · 잔해가 부족해요 · ✕ |
| upgrade.reset · reset_confirm | string | 테스트 빌드 기록 지우기 (두 번 눌러 확정 — H-17 질문 7) | 기록 지우기 · 한 번 더 누르면 지워져요 |
| upgrade.fx.{stat} (4) | string | 지금 → 다음 효과 | `데미지 {a} → {b}` · `초당 {a} → {b}회` · `점프 +{a}% → +{b}%` · `하강 +{a}% → +{b}%` |
| upgrade.now.{stat} (4) | string | MAX일 때 지금 효과만 | `데미지 {a}` … |
| upgrade.fx · upgrade.now .{max_hp · push_power · auto_defend} | string | **M7-E** 강화 3종 효과 (행은 C) | `체력 {a} → {b}` · `받치는 힘 +{a}% → +{b}%` · `자동 받치기 {a}% → {b}%` · `체력 {a}` … |
| upgrade.fx · upgrade.now .{worker_count · worker_speed · worker_yield} | string | **M10** 일개미 강화 3종 효과 (행은 C · 개미굴 화면) | `일개미 {a} → {b}마리` · `빠르기 +{a}% → +{b}%` · `재화량 +{a}% → +{b}%` · `일개미 {a}마리` … |
| hud.height · hud.record · fx.record · fx.record_bonus | string | **M9 (H-95)** 높이 표시 (카메라가 올라갔을 때) · 최고 높이 선 옆 · 신기록 · 보너스 | `{m}m` · `최고 {m}m` · `신기록!` · `+{n}` |
| fx.tower_warn · fx.tower_break · fx.tower_bonus | string | **M11 (H-98)** 탑 경고 · 탑 깸 · 탑 잔해 | `탑이 온다!` · `탑 와르르!` · `+{n}` |
| offline.title · offline.body · offline.claim · offline.capped | string | **M12 (I-37)** 오프라인 팝업 제목 ({h} 시간 · {m} 분) · 내용 ({a} 지갑 · {b} 굴 앞 — b 0이면 앞 줄만) · 버튼 · 최대 시간에 걸림 ({h}) | `자리 비운 {h}시간 {m}분 동안` · `지갑 +{a} · 굴 앞 +{b}` · `받기` · `(최대 {h}시간)` |

- `{n}` = 숫자 자리 · `{label}` = 메뉴 이름 자리 (`toast.menu_wip`) · `{a}` · `{b}` · `{max}` = 강화 효과 · 최대 Lv — **view가 core 값으로 채움** (H-05 ⑤-4)

## 4. core → view 이벤트 목록 (이식 계약 — 새 이벤트는 여기 한 줄)
| 이벤트 | 인자 | 언제 |
|---|---|---|
| stageStart | stage · reason (init / advance / repeat / retreat / restart / challenge) | 스테이지 시작 |
| stageClear | stage · wasChallenge | 파괴 수가 buildings_to_clear에 닿았을 때 |
| autoAdvance | on | auto_advance가 바뀔 때 |
| spawn | seq · building_id · hp · **floors · floorHp** (M8) · **tower** (M11) | 건물 생성 (seq = 화면에 나온 순번) · M8: 층수 · 층마다 HP (아래층부터 · 합 = hp) · M11: tower = 탑 (불리언) |
| jump | kind (auto / strong / **perfect** — I-24 링 PERFECT) · apex | 점프 시작 |
| strike | arm (1 ~ 4) · damage · hpLeft · **combo** · **source** (M7: auto · target · bonus) · **floorHpLeft** (M8 — 맨 아래층 남은 HP) | 팔 1타. combo = 같은 건물에서 이어진 연타 수 (1부터). 마지막 타격 뒤 `battle.combo_window_s` 안에 다음 타격이면 +1, 아니면 1. 건물 파괴 · 착지 · 스테이지 시작 때 0 (M2 · H-10) |
| destroy | seq · y · debrisReward · **chain · bonus** (M8-W) · **tower** (M11) | 건물 HP 0 (M8: 지붕 층 HP 0) · M8-W: chain = 웨이브 안 연쇄 수 (1부터) · bonus = 연쇄 보너스 잔해 (debrisReward에 포함) · M11: tower = 탑 깸 (debrisReward = 탑 잔해) |
| **waveStart** (M8-W) | count · seqs (아래부터) | 웨이브 시작 — 줄 건물 N채 (첫 건물 spawn 바로 뒤 · 위 건물도 각각 spawn) · count 1이면 안 보냄 (꺼진 채 = 이벤트 그대로) |
| **waveEnd** (M8-W) | reason (cleared · landed) · vanished (seq 목록) | 웨이브 끝 — 다 깸 · 맨 아래 착지 (`land_ends_wave` → 위 건물 사라짐) · count 1 웨이브는 안 보냄 |
| **record** (M9) | height · prev · bonus | 최고 높이 신기록 — 점프마다 1번 (상승 → 낙하 순간 · 그 점프 머리 최고 ≥ 기록 + `record.min_step`) — height = 새 기록 · prev = 이전 · bonus = `round((height − prev) × debris_per_height)` (wallet에 바로) · `min_step` 빈칸이면 안 보냄 |
| **floorBreak** (M8) | seq · floor (1부터 · 아래층부터) · floorsLeft · hpLeft | 맨 아래층 HP 0 → 그 층만 와르르 (지붕 아님) · 넘친 데미지 버림 · 뒤이어 위층 내려앉음 (그림만) |
| land | seq · damage · antHp · **tower** (M11) | 건물 착지 — damage = ceil(남은 HP × 계수) (정수화 시점 · M8: 남은 층 HP 합) · M11: tower = 탑 착지 (데미지 상한 = 기본 HP) |
| **towerWarn** (M11) | floors | 탑 경고 — 스테이지 마지막 건물을 깬 순간 (N번째 클리어) · 쉼 뒤 탑 1채 |
| **offline** (M12) | awayS · usedS · capped · made · deposit · pileAdd | 오프라인 보상을 넣은 순간 1번 (켤 때 · 다시 보일 때 — view가 core 함수를 부른 뒤) · deposit = 지갑에 들어간 양 · pileAdd = 굴 앞 더미에 남은 양 (made − 나른 양) |
| antDown | stage | 개미 HP 0 |
| tapIgnored | reason (airborne / cooldown / down / pinned / **noChance** / **noBuilding** — M7) | 탭을 무시할 때 (M7: 기회 없음 · 건물 없음 · 위쪽 빈 곳) |
| **windupStart** (M5) | — | 도움닫기 시작 (지면 · 건물이 떨어지는 중 · `windup_s` > 0). 남은 시간 = `ant.windupLeft`. 깔리면 (land) 취소 · 다음 건물이 떨어지면 처음부터. 스테이지 시작 · 후퇴 · 재시작 · [도전] · 기절 회복 뒤 첫 점프에도 (H-34) |
| **timingChance** (M7) | fromS · toS (circle = 창의 남은 도움닫기 시간 · ring = GOOD 시작까지 남은 시간 · 0) | 이번 도움닫기에 강점프 기회 (`mode` timing · 확률 · 최소 간격). windupStart 바로 뒤 · ring이면 이 도움닫기는 실제 시간 (`ring_s` + `good_s`) |
| **timingResult** (M7) | ok · **grade** (perfect · good · early — I-24) | 기회 중 첫 탭 — ring: 겹침 ± perfect_s = perfect (jump perfect) · ± good_s = good (jump strong) · 더 빠름 = early (헛발 · 기회 끝 · 끝에 보통 점프). circle: 창 안 = good · 밖 = early |
| **targetsSpawn** (M7) | targets [{id, x, y}] (전투 구역 비율 좌표) · lifeS (실제 시간) | 매달림 시작 (contact) · 확률 · 개수 = 시드 난수 |
| **targetHit** (M7) | id | 과녁 탭 → 뒤이어 strike (source target · nextArm · combo · 마무리 · 마지막 일격 규칙 그대로). **M7-E `action` defend면 strike 대신 defend + 반동** (닿기 전이면 닿는 순간 1타 뒤 · 3 / 3이면 `targetsEnd perfect` · `perfect` · strike bonus 뒤 defend) |
| **defend** (M7-E) | seq · lift · auto · n | 받치기 — 건물 밑면 += lift (≤ `lift_max_y` · core는 바로) · 낙하 멈춤 `push_s` · n = 이 건물 받친 순번 (1부터 · ≤ `max_per_building`). **손 = 과녁 맞힘 → 개미 반동 (매달림 끝)** · 자동 (auto true) = 매달림 시작에 뽑고 **매달림이 끝날 때** (I-28 · I-32 · H-73) |
| **targetMiss** (M7) | missesLeft | 과녁이 있는 동안 빈 곳 탭 |
| **targetsEnd** (M7) | reason (expire · missLimit · hangEnd · perfect) | 남은 과녁 사라짐 (벌칙 없음) — expire = 수명 · missLimit = 위쪽 빈 곳 탭 miss_limit번 · hangEnd = 매달림 끝 (`end_on_hang` TRUE · 체인) / 건물 파괴 · 착지 (FALSE = 건물 단위) / **개미 착지 (공통 — H-61)** · perfect = 다 맞힘 |
| **perfect** (M7) | — | 묶음을 다 맞힘 → 뒤이어 strike (source bonus) × `perfect_bonus_strikes` |
| **deposit** (M4) | amount · wallet · **index · count** (M7-E) | 파괴 뒤 `economy.carry_delay_s` (+ index × `carry_interval_s`)가 지나 잔해가 굴에 도착 — wallet += amount. 후퇴 · 재시작 · 도전이 있어도 예약은 그대로. **M7-E: 운반 개미 한 마리 = 한 번** (index 0 ~ count−1 · 합 = debris_reward — I-30) · **M10 더미 켬**: 일개미 i가 왕복 절반 (굴 안)에 닿을 때 — amount = floor(짐 × 재화량 %) · index = 일개미 번호 · count = 지금 일개미 수 (이벤트 모양 그대로) |
| **upgrade** (M4) | id · level · cost · wallet | 강화 구매 성공. 데미지 · 타격 간격 = 다음 타격부터, 점프력 · 이동속도 = 다음 점프부터 · **M7-E 체력 = 바로 (HP + 늘어난 만큼 · 기절 중 = 최대만) · 받치는 힘 · 자동 받치기 = 다음 받치기 · 다음 매달림부터** |

**view → core 입력 계약 (InputRouter action)**: strongJump · challenge · menu{id} · openNest{via: tap / swipe_down / button} · closeNest{via: button / swipe_up}
- M3-E: `cycleSpeed` — HUD [×1] 버튼 (InputRouter 버튼 · 강점프와 안 겹침). 배속 값은 view가 들고 `sim.update(dt × 배속)` · 히트스톱 · 트윈 · 모션 · 잔해 · 일개미도 같은 배속 · 효과음 높이는 그대로 · core가 한 번에 받는 시간 상한 0.25초 그대로 (×3이면 12fps 이하부터 게임 시간이 늦어짐 — `?debug`에 실제 배속)
- M4: `buyUpgrade{id}` · `closeUpgrade{via: button / outside}` · `resetSave` (두 번째 누름). InputRouter `upgrade` 모드 = 패널 버튼만 받고 바깥 탭은 닫기 (강점프 안 됨, H-17 질문 6). 구매 결과 = core `buyUpgrade(id)` → ok / short (부족) / max
- **M7-E 치트 (`?cheat` · [프로토만])**: core 입력 `setCheat({ autoDefendPct, pushMult, weightMult, infiniteHp })` · `addDebrisCheat(n)` — `setTimeScale`처럼 시트 값을 덮기만 (끄면 시트 값) · 세이브 안 함 · 목록 = §6
- **M7-E 탭 길 (`tap_route` state)**: `tapBattle` = 과녁 살아 있음 → 과녁 (화면 어디든) · 없음 → 링 기회 · 없음 + `tap_max_y` 위 → 무시

**저장 (M4 — 형식 v1, H-17 ③)**: 키 `crumble-ant.save` · `{ v: 1, debris, upgrades: {upgrade_id: Lv}, stage, auto_advance }`. 만들기 · 검증 · 버전 변환 = `src/core/save.ts` (읽고 쓰기는 view). 저장 시점 = deposit · upgrade · stageStart · 화면을 떠날 때 (1초에 한 번 이하). 도전 중 = 도전 전 스테이지 · auto_advance OFF로. 운반 중 잔해는 저장 안 함 [프로토만] · **M10 (H-92): 선택 칸 `pile` = 굴 앞 더미 + 일개미가 든 짐 (새로고침에 안 잃음 · 옛 세이브 = 0 · 버전 v1 그대로)** · **M9 (H-95): 선택 칸 `best_height` = 최고 높이 기록 (신기록 켬일 때만 · 옛 세이브 = 0)** · **M7-E: 운반 개미가 여럿이면 deposit 저장 = 마지막 개미 (index = count − 1)일 때만** (I-30). **M12 (I-37): 선택 칸 `saved_at` = 마지막 저장 시각 (ms) — view만 읽고 씀 (core는 숫자만 통과) · 저장마다 · 화면 숨김 · 오프라인을 넣은 직후 · 옛 세이브 = 없음 (이번엔 보상 0) · 버전 v1 그대로**. 못 읽으면 새로 시작 + 원본을 `crumble-ant.save.bad`로

**히트스톱 (M2 A)**: view가 그 시간 동안 `sim.update`를 부르지 않는다 (core 시계를 통째로 멈춤 — H-10 ⑥-1). 결과는 게임 시간 기준이라 그대로, 벽시계로만 늦어짐. 방치 · 오프라인 보상이 생기면 게임 시간 기준으로 계산

**결정성**: 고정 스텝 1/120초 (프레임레이트와 무관) · core에 난수 없음 (잔해 흩어짐은 view 연출) · 잔해 팝업 숫자 = floor(debris_reward ÷ 조각 수), 나머지는 첫 조각 (`carry_ants` 1일 때) · **M7-E `carry_ants` > 1이면 팝업 = deposit amount 그대로 (core가 나눔)**

## 5. 연출 목록 (새 연출은 여기 한 줄)
| 이름 | 트리거 이벤트 | 시간 | 느낌 | 데이터 키 |
|---|---|---|---|---|
| 점프 늘어남 | jump | 0.14초 | 몸이 위로 늘었다가 돌아옴 (강점프는 더 크게) — **M3-C 모션 켬이면 "도약"으로 바뀜** | — (모션 끔) · `motion.launch.*` (켬) |
| 강점프 먼지 고리 | jump (strong) | 0.32초 | 발밑 흰 고리가 퍼짐 | — |
| 팔 찌르기 | strike | 0.11초 | 그 슬롯 팔이 위로 찌름 (슬롯별 색) | `fx_config` arm.stretch · punch.ms |
| 건물 흔들림 · 금 | strike | 0.09초 | 좌우로 흔들림 · HP가 줄수록 금이 늘어남 (6단계) | `fx_config` building_shake.* · crack.steps |
| 데미지 숫자 | strike | 0.75초 | 흰 숫자가 떠오르며 사라짐 | `fx_config` damage.* |
| 와르르! 글자 | destroy | 0.75초 | 큰 노란 글자 | `fx.crumble` (문구) · `fx_config` crumble_text.px · ms |
| 잔해 버스트 · 화면 흔들림 | destroy | 조각이 지면에 닿을 때까지 · 0.14초 | 조각이 튀었다 떨어짐 · 약한 흔들림 | `strip.debris_pieces` · `fx_config` camera.destroy_* |
| **M2 A** 히트스톱 | strike (hpLeft 0 = 마지막 일격) | 0.04초 · 0.09초 | 맞는 순간 전체가 멈칫 (core 시계 정지) | `fx_config` hitstop.* |
| **M2 B** 건물 번쩍 | strike | 0.08초 | 건물이 흰색으로 번쩍 | `fx_config` flash.* |
| **M2 C** 타격 흔들림 | strike · destroy | 0.06초 · 0.18초 | 매 타격 약하게 · 마지막 일격 · 파괴는 크게 (M1 파괴 흔들림 대체) | `fx_config` camera.hit_* · final_* |
| **M2 D** 연타 카운트 | strike (combo) | 0.6초 | 데미지 숫자 팝 + 2타부터 건물 옆 "N HIT!"이 칠 때마다 튕김 | `fx_config` combo.* · `fx.combo` (문구) |
| **M2 E** 펀치 과장 | strike | 0.11초 | 팔이 1.8배 늘고 팔 끝 주먹이 커졌다 돌아옴 (코믹 과장) | `fx_config` punch.* |
| **M2 F** 타격 파편 · 먼지 | strike | 0.3초 | 타격점(건물 밑면)에서 작은 조각 · 먼지가 튐 | `fx_config` hit_debris.* |
| **M2 G** 임시 합성음 | strike · strike(마지막) · destroy | 0.07초 · 0.18초 · 0.6초 | "퍽"(연타마다 조금씩 높게) · "쾅" · 내려가는 "와르르" — WebAudio 생성, 첫 탭 뒤 | `fx_config` sfx.* |
| **M2** "와르르!" 대비 | destroy | 0.75초 | 어두운 받침 판 + 굵은 테두리 (잼병 L-05) | `fx_config` crumble_text.plate_alpha · stroke_px |
| **M2** [FX] 패널 | (HUD 가운데 [FX] 버튼) | — | A ~ G · 대비를 하나씩 켜고 끔 (기본 전부 켬). 끄면 그 연출은 M1 모습 그대로 | — (테스트 빌드 확인용) |
| **M3-C** 점프 모션 | ground (지면 대기) · jump · rise · contact · fall · phase fall → ground | 대기 0.15초 · 0.14초 · 단계 동안 · 0.12초 | 웅크림 (다리 접힘 · 몸 낮춤) → 도약 (몸 늘어남) → 상승 (다리 모음 · 팔 위로) → 매달림 (다리 늘어뜨림 · 흔들림) → 하강 (다리 · 팔 벌림) → 땅에 닿음 (찌그러짐 + 먼지 고리). 강점프 = × strong_scale. 도형 · 그림 같음 | `fx_config` motion.crouch · launch · rise · hang · fall · land · strong_scale · blend_ms |
| **M5** 도움닫기 웅크림 | windupStart → 점프 | windup_s (0.5초 · ×3에서 벽시계 약 0.17초) | 도움닫기가 켜지면 M3-C 웅크림이 도움닫기 전체에 걸침 (`crouch.lead_s` 대신 `windup_s`) · 탭하면 바로 강점프 | `battle.jump.windup_s` · `fx_config` motion.crouch.* |
| **M3-C** 공격 모션 | strike | 타격 간격 × 0.9 (0.12초 → 108ms · 0.067초 → 60ms) | 당기기 (바깥 아래로) → 내지르기 (위로 곧게 · 무기 회전 · E 켬이면 늘어남 · 무기 커짐) → 복귀 + 치는 쪽으로 몸통 반동. 히트스톱 중엔 같이 멈춤 (H-21 Q3). 그림 모드는 팔이 늘어나지 않고 팔 전체가 튀어나감 | `fx_config` motion.strike.* |
| **M3-D A** 4연타 마무리 | strike (combo % finisher.every == 0 · 마지막 일격 아님) | 0.07초 멈춤 · 0.12초 흔들림 | "다다다 쾅!" — 긴 히트스톱 · 큰 흔들림 · 큰 별 · 큰 조각 · 낮은 "쾅" · 팔 늘어남 ×1.2 | `fx_config` finisher.* |
| **M3-D B** 충격 별 · 건물 밀림 | strike | 0.14초 · 0.09초 | 무기 끝에 노란 별 (어두운 테두리 — L-05) · 건물 그림이 위로 살짝 튕김. 그림 파일이 있으면 별 대신 그림 | `fx_config` impact.* · `art_config.impact_file` |
| **M3-D** [FX] 토글 2개 | ([FX] 패널) | — | "4연타 마무리" · "충격 · 밀림" — 끄면 M3 모습 | — (테스트 빌드 확인용) |
| **M6** 건물 · 배경 그림 | (늘 · `env_enabled`) | — | 건물 = 그림 (밑면 = core 밑면 · 폭 = 건물 폭) · 번쩍 = 그림 흰색 칠 · 금 = 밑면 쪽 판정 상자 안 (그림 켬 = 건물 그림 모양으로 가림 — H-49) · HP 바 · 흔들림 · 밀림 · 착지 납작 그대로. 하늘 = 전체 화면 · 띠 = 한 장을 두 번 잘라 덤불(건물 뒤) / 땅(일개미 층) · 띠 아래 빈 곳 = 그림 맨 아래 흙색 | `art.xlsx` building_art · art_config env_* |
| **M6** 마지막 일격 링 | strike (hpLeft 0) | 0.28초 | 충격 별과 같이, 타격점에서 링이 퍼지며 사라짐 | `fx_config` final_ring.* · `art_config.ring_file` |
| **M6** 파괴 파편 · 먼지 | destroy · strike (마무리 · 마지막) | 조각 = 지금 그대로 · 먼지 0.5초 | 잔해 조각 (일개미가 주워 감) · M3-D 큰 조각 = 건물별 파편 그림 (회전 · 크기 · 좌우 뒤집기) · 먼지가 퍼지며 사라짐. 매 타격 작은 파편 (M2 F)은 도형 그대로 | `fx_config` debris_img.* · destroy_dust.* · `building_art.debris_file` |
| **M6** [ART] · [FX] 토글 | ([ART] · [FX] 패널) | — | [ART] "건물 · 배경 그림" · [FX] "파괴 그림 이펙트" — 끄면 지금 화면 | — (테스트 빌드 확인용) |
| **M7** 터치 과녁 | targetsSpawn (H-56: 닿기 직전) · targetHit · targetsEnd | 수명 (실제 1.2초 · 체인 0.7초 — H-64) · 터짐 0.12초 · 사라짐 0.15초 | 720폭 지름 96px · 흰 받침 + 진한 테두리 (L-05) · 가운데 빨강 표적 · 바깥 고리가 남은 시간만큼 줄어듦 (core 값). 탭 = 그 자리 충격 별 + 팔 한 번 더 · 터짐. 놓침 = 조용히 작아지며 사라짐 | `fx_config` target.px · `battle.targets.*` |
| **M7** 타이밍 원 | timingChance → timingResult · jump | 도움닫기 동안 | 기회일 때만 개미 발밑 원 (지름 260px → 개미 폭) · 창 안 = 노랑 굵게 · 성공 = "타이밍!" + 강점프 먼지 고리 · 실패 = 회색으로 꺼짐 | `fx_config` timing.ring_px · `fx.timing_ok` |
| **I-24** 줄어드는 링 | timingChance → timingResult · jump | 기회 도움닫기 (실제 0.5초) | 기회 = 개미 반짝 + 큰 링 (지름 340px → 발밑 원) · 웅크림이 같이 깊어짐 · 겹침 = 발밑 원 노랑. PERFECT = "PERFECT!" + 흔들림 · 초강점프 · GOOD = "GOOD!" · 헛발 = "헛발!" + 링 회색으로 꺼짐 · 판정 시각은 core 값으로만 그림 | `fx_config` ring.* · `fx.timing_*` · `strong_timing.*` |
| **I-26** 링 다듬기 · 체인 과녁 | timingChance · targetsSpawn · targetHit | 기회 도움닫기 (실제 0.7초 · ring 0.6) · 체인 과녁 수명 | 링 = **개미 몸 중심** (받침 + 굵은 테두리 · 몸 원 220px로 줄어듦) · 기회 = 머리 위 "!" + 화면 아래 절반 살짝 밝힘 · 겹침 = 안쪽 원 번쩍 + 처음 3번 "탭!" · 기회 동안 슬로 (계산). 체인 과녁 = 1개씩 건물 그림 안 · 맞히면 그 자리 별 + 팔 한 번 더 · 다음 과녁 | `fx_config` ring.* · `targets.chain_*` · `fx.timing_*` |
| **M7** PERFECT | perfect | 0.75초 | "PERFECT!" (받침 판 — "와르르!"와 같은 대비) + 보너스 1타는 마무리 크기 연출 | `fx_config` perfect.text_px · `fx.perfect` |
| **M7-E** 받치기 과녁 | targetsSpawn (`action` defend) · targetsEnd | 체인 과녁 수명 · 튀어나옴 0.12초 · 마지막 0.2초 깜빡 | **노랑 · 주황 버튼 + 흰 위 화살표** (그림 `art_config.defend_*_file`이 있으면 그림 · 없으면 같은 모양 도형 · 진한 테두리 L-05 — H-72 · 아트 #96) · 지름 180px · 자리 = core (개미 옆 dx 0.3) · 아래 "받쳐!" · 위 체인 칸 "n / m" (점프를 넘어 이어짐) · 남은 시간 = 줄어드는 링 (그림) / 테두리 호 (도형) · **처음 3번 손가락 톡톡 + "눌러!"** | `fx_config` defend.target_px · pop_* · blink_ms · hint_count · `art_config` defend_*_file · `fx.defend_target` · `fx.defend_tap` · `fx.chain_count` |
| **M7-E** 받치기 | defend (auto false) | 히트스톱 30ms · 흔들림 0.12초 · 자세 0.18초 · 건물 0.25초 · 반동 0.18초 | 짧은 멈칫 · **건물이 크게 올라감 (core 바로 · 그림 ease-out)** · **개미 튕겨 내려옴 + 찌그러짐 (I-32)** · 위 두 팔 위로 · 아래 팔 벌림 (콘티 F-10) · 위 팔 손끝 번쩍 · 먼지 · "버텨!" · 체인 순서마다 글자 · 흔들림 +25% (그림만) · 3 / 3 = "PERFECT!" | `fx_config` defend.* · `fx.defend_hold` |
| **M7-E** 받치기 놓침 | targetsEnd (perfect 아닌 끝 전부 — H-71: 체인 과녁은 거의 다 매달림 끝으로 끝남 · 파괴면 건물이 없어 안 그림) | 0.16초 | "놓침" + 건물이 툭 내려앉는 흔들림 (그림만 · 벌 없음 · 체인 끝) | `fx_config` defend.miss_* · `fx.defend_miss` |
| **M7-E** 자동 받치기 | defend (auto true) | 받치기 × 0.5 | 같은 연출을 작게 · 글자 없음 · 먼지만 | `fx_config` defend.auto_scale |
| **M7-E** 링 대비 (H-66 메모) | timingChance | — | 흰 링 → **진한 받침 위 노랑 링** · "!" = 머리 옆 (더듬이 피함) · depth = HP 바 위 (×2 겹침) | `fx_config` ring.plate_alpha |
| **M7-E** "과녁 ×1" 안내 | (배속 > `targets.max_speed`) · 넘는 순간 · 처음 켤 때 | 토스트 0.12 + 1.5 + 0.3초 | 배속 버튼 아래 노랑 글자 + 진한 받침 (H-72) · **넘는 순간 · 저장된 배속으로 켤 때 전투 구역 위쪽 토스트 "과녁은 ×1에서만" (H-76 — 작은 글자는 HUD 오른쪽 위라 못 봄)** | `hud.targets_x1` · `toast.targets_x1` · `fx_config` targets_x1.toast_ms |
| **M8** 층 건물 그림 | spawn (floors) | — | 층 조각 파일 3칸 있으면 **쌓기** (1층 + 중간 × (N − 2) + 지붕 · 키 커짐) · 없으면 **자르기** (그림 1장을 N칸 · 지붕 = `cut_roof_ratio`) · 금 = 맨 아래층 안에만 · HP 바 = 지금 층 HP + 층 칸 (□□■) | `building_art` cut_roof_ratio · floor_*_file |
| **M8-D** 층 깨짐 (H-85) | floorBreak (floor k) | 히트스톱 50ms × 세기 · 판 0.48초 · 내려옴 0.11초 → 눌림 0.08초 → 튐 0.16초 · 흔들림 0.12초 · 층 칸 0.26초 | 깨진 층이 **판 2조각**으로 좌우로 갈라져 바깥으로 돌며 바닥까지 → 닿으면 파편 (벽 조각 `floor_debris_file` · 일개미 안 주워 감) + 먼지 · 위층 한 칸 내려옴 → **털썩** (세로 눌림 · 가로 퍼짐 → 살짝 튐 — 그림만) + 이음매 먼지 · **세기 = 층 순서** (1층 < 2층 < … · 가장 센 층 < 파괴) · HP 바 잃은 층 칸 번쩍 + 튀어나옴 · 지붕 (destroy) = 지금 파괴 연출 (가장 큼 · "와르르!") · 배속과 상관없이 | `fx_config` floor_break.* · `building_art` floor_debris_file · `art_config` dust_file |
| **M8-D** 층 금 (H-85) | strike (floorHpLeft) | — | 맞는 층 HP ≤ 50% · ≤ 25%에서 금 한 단계씩 (`crack_lines`줄) · **그 층 묶음 안** (층과 같이 흔들리고 판에 남아 떨어짐) · 1층 건물 = 지금 금 (`crack.steps`) 그대로 | `fx_config` floor_break.crack_at_pct · crack_lines |
| **M8-W** 우르르! (H-88) | waveStart (count ≥ 2) | 0.9초 | 전투 구역 위쪽 받침 글자 "우르르!" + 흔들림 작게 · 위쪽 끝 "▲ +N" (화면 밖 줄 건물 수 — 줄어듦) | `fx_config` wave.warn_* · more_px · `fx.wave_warn` · `fx.wave_more` |
| **M8-W** 줄 건물 (H-88) | spawn (줄) · 매 프레임 core y | — | 위 건물 = 그림 그대로 (HP 바 = 맨 아래만 · 위 건물 = 층 칸만) · 맨 아래가 깨지면 다음 건물이 그대로 맨 아래 (HP 바가 붙음) | — |
| **M8-W** 와르르 ×N (H-88) | destroy (chain ≥ 2) | 0.8초 | "와르르!" 대신 "와르르 ×N" (연쇄마다 커짐) · 보너스 잔해는 운반 숫자에 합쳐짐 | `fx_config` wave.chain_* · `fx.wave_chain` |
| **M8-W** 웨이브 끝 (착지) (H-88) | waveEnd (landed) | 0.45초 | 위 건물들이 좌우로 흩어지며 흐려져 사라짐 (잔해 없음 · 깬 수 아님) | `fx_config` wave.vanish_ms |
| **M7-E** 운반 개미마다 +N | deposit (index · count) | 운반 팝업 0.8초 | 개미마다 "+N" · HUD 잔해 톡 (I-30) · 조각 수 = core count · 배경 행렬 = 빈손 그대로 · 소리 = 이번엔 안 함 (제안만) | `economy.carry_*` · `strip.popup_*` |
| **M10** 굴 앞 더미 (H-92) | 매 프레임 core `pile` | — | 굴 입구 앞 잔해 더미 그림 (조각 쌓기) · 폭 = `pile.min_px` ~ `max_px` (로그 · `full_at`에서 상한) · 0이면 없음 · 더미 켬에서만 | `fx_config` pile.* |
| **M10** 일개미 왕복 (H-92) | 매 프레임 core `workers` (왕복 진행 · 짐) | 왕복 = core 시간 | 일개미 N마리 = core 상태 그대로 그림 (더미 ↔ 굴 · 짐 = 잔해 조각 `worker.load_px` · 빈손) · view가 따로 안 셈 · 도착 "+N" · HUD 톡 그대로 (I-30) · 꺼진 채 = 지금 띠 행렬 그대로 | `fx_config` worker.load_px |
| **M10** [굴] 점 · 개미굴 일개미 칸 (H-92) | 매 프레임 (더미 · 지갑 · Lv) | — | [굴] 버튼 오른쪽 위 점 (일개미 강화를 살 수 있거나 더미 ≥ `nest.dot_pile`) · 개미굴 화면 = 일개미 강화 3줄 (전투 강화 패널과 같은 줄 모양) + 더미 양 + 지금 일개미 | `fx_config` nest.dot_* · `nest.*` · `upgrade.*.worker_*` |
| **M9** 카메라 (H-95) | 매 프레임 core `camTarget` | 오름 0.18초 · 내림 0.42초 | 땅 · 하늘 · 건물 · 개미 · 연출이 한 층으로 위아래 (HUD · 띠 · 메뉴 고정) · 올라가면 띠 위 "먼 땅" 그라데이션 · 화면 위 줄 건물이 보임 (▲ +N은 화면 밖만) · 배속 ≥ `fast_lock_from` = 매달림 높이에서만 · **카메라 ≤ 개미 발** (×3 착지가 카메라보다 빨라도 개미가 띠 뒤로 숨지 않음) | `fx_config` camera.* · `battle.camera.follow_line` |
| **M9** 높이 표시 · 최고 높이 선 · 신기록! (H-95) | 카메라 > 0 · record | 신기록 0.9초 | 카메라가 올라가면 HUD 아래 "{m}m" · 최고 높이 = 점선 (월드 y · "최고 {m}m") · 신기록 = 받침 글자 "신기록!" + "+N" (보너스 있을 때 · 그 순간 머리 위 **화면 자리에 고정** — 카메라가 내려와도 HUD와 안 겹침) | `fx_config` record.* · height.* · `hud.height` · `hud.record` · `fx.record*` |
| **M11** 탑 경고 · 올려다보기 (H-98) | towerWarn · spawn (tower) | 경고 1.4초 · 올려다보기 0.7 + 0.5 + 0.7초 | "탑이 온다!" 받침 글자 (화면 고정) + 흔들림 · 탑이 나오면 카메라가 꼭대기까지 올라갔다 내려옴 (view만 · core `camTarget` 그대로 · **개미가 탑에 닿거나 과녁이 나오면 바로 끝** · 그동안 높이 글자 숨김 · ×`fast_lock_from` 이상 = 안 함) · 탑 그림 = 층 쌓기 (주택 — 층수만큼) · 자르기 (다른 건물 — **몸통을 늘이지 않고 지붕 밑 조각을 반복**해 몸통 × `height_mult`) · 폭 × `draw_w` (HP 바 · 과녁 = 판정 폭 그대로) | `fx_config` tower.warn_* · peek_* · height_mult · draw_w · `fx.tower_warn` |
| **M11** 탑 와르르 (H-98) | destroy (tower) | 1.2초 | 층 와르르 = M8-D 그대로 · 마지막 = "탑 와르르!" (받침 · 화면 고정) + 큰 흔들림 + "+N" · 착지 = 지금 착지 연출 | `fx_config` tower.break_* · `fx.tower_break` · `fx.tower_bonus` |
| **M12** 자리 비운 동안 (I-37) | offline | 팝업 0.4초 · [받기] 뒤 숫자 0.9초 · 쏟아짐 0.7초 | 돌아온 순간 받침 팝업 (어두운 덮개 위 · 테두리 — L-05) "자리 비운 {h}시간 {m}분 동안" · 지갑 +A · 굴 앞 +B · 최대 시간이면 "(최대 8시간)" → **팝업 동안 전투 멈춤** (view가 `sim.update`를 안 부름 — 시간만 멈춤 · 결과 그대로) → [받기] (연출만 · 값은 이미 들어감 Q4) → HUD 잔해 숫자가 올라감 · B > 0이면 굴 앞 더미로 잔해가 쏟아지고 일개미가 지금 규칙대로 나름 | `fx_config` offline.* · `offline.title` · `offline.body` · `offline.claim` · `offline.capped` |
| **M7** [FX] 토글 | ([FX] 패널) | — | "M7 과녁 · 타이밍 원" — 끄면 그림만 안 보임 (판정은 그대로 — 테스트용) | — |
| **M3-E** 배속 버튼 · 가벼운 연출 | (HUD 오른쪽 아래 [×1]) · 배속 ≥ 2 | — | 누를 때마다 ×1 → ×1.5 → ×2 → ×3 → ×1. ×2 이상: 일반 타격 멈춤 · 흔들림 끔 · 일반 타격음 3타에 1번 · 공격 모션 최소 33ms | `speed.levels` · `fx_config` speed_fx.* · motion.strike.min_wall_ms · `hud.speed` |
| **M3-C** [FX] 모션 토글 | ([FX] 패널) | — | 끄면 M3 모습 (팔 찌르기 트윈 · 점프 늘어남) | — (테스트 빌드 확인용) |
| **M3** 표정 바꾸기 | land · antDown | hit_face_ms · 기절 동안 | 착지 피격 = head_hit · 기절 = head_down · 그 외 head_normal | `art_config.hit_face_ms` |
| **M3** 파츠 그림 | (늘) | — | 도형 대신 파츠 그림 조립. M2 연출(펀치 과장 = 팔 늘이기 + 손 소켓 키우기 · 찌그러짐 등)은 같게 | `art.xlsx` 전부 |
| **M3** [ART] 패널 | ([FX] 옆 [ART] 버튼) | — | 그림 켜기 / 끄기 · 팔 슬롯별 무기 (8종 + 맨주먹) · 기준점 보기 · 크기 슬라이더 | `art_config.*_max` (테스트 빌드 확인용) |
| 잔해 집어가기 | (잔해가 지면에 닿음) | 0.3초 대기 + 0.16초 | 땅속으로 쏙 → 띠에 운반 일개미 | `strip.debris_pickup_s` |
| 운반 행렬 | (계속) | — | 일개미가 좌 → 우로 걸음 (메뉴 뒤 레이어) | `strip.worker_*` · `strip.ambient_*` |
| 운반 팝업 | (일개미가 굴 입구 도착) → **M4: deposit** | 0.8초 | `+N`이 떠오름. M4부터 = 실제 재화 도착 (core 시각에 맞춰 일개미가 걸음) · 배경 행렬은 팝업 없음 | `strip.popup_*` · `debris_reward` |
| **M4** HUD 잔해 | deposit · upgrade | 0.2초 | 숫자가 톡 튀어오름 (들어올 때) · 줄어들 때는 바로 | `hud.debris` |
| **M4** 강화 패널 | ([강화] 버튼) · upgrade | 0.22초 · 0.15초 | 아래에서 올라옴 · 산 카드가 짧게 튐 · 부족하면 버튼이 좌우로 흔들림 | `upgrade.*` (문구) |
| 착지 짓눌림 · 화면 흔들림 · 피격 숫자 | land | 0.26초 · 0.26초 · 0.75초 | 개미 납작 · 강한 흔들림 · 빨간 `-N` | — |
| 착지 건물 사라짐 | (landed_linger 끝) | 0.22초 | 납작해지며 사라짐 | `battle.building.landed_linger_s` (대기) |
| 기절 | antDown | down_duration_s | 납작 + "@ @ 기절!" 흔들림 | `battle.ant.down_duration_s` · `ant.down` |
| 토스트 | stageStart · stageClear · 메뉴 | 0.12초 + 1.5초 + 0.3초 | 전투 구역 위쪽 안내 | `toast.*` |
| [도전] 강조 | autoAdvance (off) | 0.52초 왕복 | 숨쉬기 1.0 ↔ 1.08 + 빛 번짐 (기획서 §4-2) | — |
| 개미굴 열기 · 닫기 | openNest · closeNest | 0.28초 · 0.22초 | 아래에서 올라옴 · 내려감 | — |

- "—" = view 상수 (점프 늘어남 · 먼지 고리 · 개미굴 열기 등 — M2가 건드리지 않는 연출, H-10 ⑥-4)

## 6. 디버그 패널
| # | 기능 |
|---|---|
| `?cheat` (M7-E · [프로토만]) | 왼쪽 위 HUD 아래 작은 DOM 패널 — 주소에 `?cheat`가 있을 때만. 자동 받치기 % (입력 · ±5) · 받치는 힘 × (0.5 · 1 · 2) · 무게 × (0.5 · 1 · 2) · 체력 무한 · 잔해 +1000. core 입력 `setCheat` · `addDebrisCheat` (§4) · 세이브 안 함 (I-28) |

## 7. 마일스톤 · 완료 조건
| M | 이름 | 완료 조건 | 머지 커밋 (완료 기록) |
|---|---|---|---|
| M0 | 저장소 세팅 | 세로 720×1280 빈 장면 · `npm test` · `build` · `smoke` ✅ · `data` · `data:check` ✅ · CI ✅ | `d57359f` (PR #4) |
| M1 | 코어 루프 (PR #2 이식) | ① 화면 720×1560 · HUD / 전투 / 띠 = 6 / 84 / 10% (core 레이아웃 테스트) ② PR #2 테스트 57개 이식 통과 + [굴] 버튼 테스트 ③ **`npm run measure` 표 = PR #2 본문 표** (다르면 이유를 PR에) ④ `data` · `data:check` ✅ (시트 4개 · PK · FK) ⑤ smoke: 콘솔 오류 0 · 전투 구역 그려짐 · 15초 안에 건물 파괴 수 > 0 ⑥ 화면 6컷 (매달려 연타 · 잔해 → 운반 팝업 · 착지 피격 · 기절 · 후퇴 + [도전] · [굴] → 개미굴) 360 / 390 / 430 폭 ⑦ 이 문서 §3 · §4 · §5 · §7 | `ff3175d` (PR #9) |
| M2 | 타격감 보강 (I-10) | ① **`npm run measure` 표 = M1 표** ② 테스트: M1 59개 + 연타 카운트(core) · 히트스톱 시계 · fx_config 검증 ③ **[FX] 전부 끔 = M1 화면** (같은 장면 M1 빌드와 나란히 · 끈 상태에서 M2 연출 객체 0개 자동 확인) ④ smoke ✅ (콘솔 오류 0 · 첫 탭 전 소리 객체 없음) ⑤ 화면 컷: 연타 중 ("N HIT!" · 번쩍 · 큰 주먹) · 마지막 일격 · "와르르!" 받침 · [FX] 패널 — 360 / 390 / 430 ⑥ 히트스톱 지연 측정 (스테이지 1 · 5 · 7 — 건물당 %) PR 본문에 ⑦ 이 문서 §3 · §4 · §5 · §7 | `d563925` (PR #16) |
| M3 | 아트 적용 — 개미 파츠 + 무기 8종 (I-11 · H-12) · C 모션 (I-14 · H-21) | ① **`npm run measure` 표 = M2 표** (core 안 건드림) ② **그림 끔 = M2 화면** (같은 장면 나란히) ③ 그림 켬 화면 컷: 기본 자세 · 매달려 연타 (펀치 과장 + 무기) · 착지 피격 표정 · 기절 표정 · 슬롯별 무기 8종 — 360 / 390 / 430 ④ 폴백 자동 테스트 (파츠 하나 빠짐 → 도형 · 무기 빠짐 → 맨주먹) + 아트 없이 빌드 · smoke ✅ ⑤ smoke 콘솔 오류 0 (그림 켬 기본) ⑥ 데이터 검증: weapons PK · loadout FK · mounts → parts FK · 파일 이름 규칙 · art/game 파일 (폴더 없으면 경고) ⑦ `docs/art.md` · 이 문서 §3 · §5 · §7 / **C (모션)**: ⑧ measure = M3 표 ⑨ [FX] 모션 끔 = M3 화면 (같은 장면 픽셀 비교 · 끈 상태에서 모션 객체 0) ⑩ 모션 화면 컷: 점프 6단계 · 공격 3단계 · 강점프 — 그림 · 도형 둘 다 (390) · 그림 ×1.5 · 무기 ×1.3 기본값 · 표정 3종이 390폭에서 구별됨 ⑪ 0.067초 간격 연타 (순수 함수 테스트 + 브라우저) ⑫ 테스트: 단계 자세 · 간격 비례 · 히트스톱 중 정지 · 모션 끔 = 기본 자세 · 그림 팔 늘어남 상한 ⑬ smoke ✅ | B `d127828` (PR #19) · C `500f6aa` (PR #28) · CA-002 `1ba2fe8` (PR #31) |
| M3-D | 공격 손맛 — 4연타 마무리 · 충격 별 · 건물 밀림 (I-16 · H-27) | ① `npm run measure` = M3 표 ② [FX] 마무리 · 충격 끔 = M3 화면 (픽셀 비교) · 전부 끔 fxCount 0 ③ 화면 컷 (그림 · 도형): 일반 타격 별 · 4번째 마무리 (큰 별 · 큰 조각 · 흔들림) · 파괴 일격 (마지막이 이김) — 390 ④ 테스트: 마무리 판정 (combo % every · 마지막 일격 제외) · 히트스톱 길이 (hit_ratio_max) · 별 크기 ⑤ 히트스톱 지연 표 `npm run measure -- --hitstop` (마무리 포함) ⑥ smoke ✅ ⑦ 이 문서 §3-4 · §5 · §7 | A `a794430` (PR #32) · B `74cf239` (PR #33) |
| M3-E | 배속 ×1 · ×1.5 · ×2 · ×3 (I-17 · H-28) | ① `npm run measure` 그대로 ② **배속별 같은 게임 시간 결과 동일** (테스트 — dt × 배속으로 돌린 sim과 ×1 sim이 같은 고정 스텝 수에서 상태 · 이벤트 같음) ③ ×3 smoke (콘솔 오류 0 · 파괴 수 오름) ④ 버튼 화면 컷 (×1 · ×1.5 · ×2 · ×3) ⑤ ×2 이상 가벼운 연출 · 모션 최소 길이 테스트 ⑥ 기절 · 후퇴 · [도전] · 개미굴 중 배속 유지 ⑦ PR에 "무료 ×3 = 재화 ×3" 확인 문구 (M4 운반 예약은 게임 시간) ⑧ 이 문서 §3 · §4 · §5 · §7 | A `c8d9c14` (PR #35) · B `6a257f1` (PR #36) |
| M4 | 강화 4종 + 소프트 재화 (I-12 · I-13 · H-17) | ① 강화 0이면 `npm run measure` 표 = M3 표 ② `npm run measure -- --upgrades` = 진행 표 (§3-6 측정 · PR 본문에) · **단일 강화 Lv 0 ~ max 퇴보 0건** ③ 테스트: 비용 (정수 반복) · 효과 정수화 · 구매 (부족 · MAX) · deposit 시각 · 저장 왕복 · 깨진 저장 → 새로 시작 + `.bad` 보관 · 버전 · 도전 중 저장 · 강화가 다음 타격 · 점프부터 적용 ④ 실제 브라우저: 구매 → 새로고침 → 잔해 · Lv · 스테이지 그대로 ⑤ smoke ✅ + 강화 패널 열기 · 구매 1회 · 콘솔 오류 0 ⑥ 화면 컷: HUD 잔해 · 패널 (가능 · 부족 · MAX) · 구매 순간 — 360 / 390 / 430 ⑦ 이 문서 §3 · §4 · §5 · §7 | B `d5b82af` (PR #38) · A `7d483d7` (PR #24) |
| M5 | 점프 도움닫기 (I-19 · I-20 · H-34) | ① `windup_s` 0 = M4 measure · `--upgrades` 표 그대로 (diff 0) ② 테스트: 도움닫기 길이 · `windupStart` · 도움닫기 중 탭 = 바로 강점프 1회 · 깔리면 취소 · 첫 점프에도 · 배속별 같은 결과 · 강화와 무관 ③ view: 웅크림 = 도움닫기 전체 · ×1 · ×3 화면 컷 ④ 켜는 C PR (0.5): measure · `--upgrades` 표 (0.3 · 0.5 비교) · smoke ⑤ 이 문서 §3 · §4 · §5 · §7 | A `5620daf` (PR #42) · B `f652c4c` (PR #43) · C `2218e36` (PR #46) |
| M6 | 건물 · 배경 아트 적용 (I-22 · H-42) | ① `npm run measure` · `--upgrades` = M5-D 표 그대로 (diff 0) ② **[ART] 건물 · 배경 끔 = 지금 화면** (같은 장면 픽셀 비교) · [FX] 파괴 그림 끔 = 지금 ③ 그림 켬 화면 컷 (390 · 360 · 430): 8스테이지 건물마다 매달려 치는 순간 · 착지 · 마지막 일격 (별 + 링) · 파괴 (파편 · 먼지) · 일개미 굴 입구 도착 + "+N" · 덤불 뒤 개미 ④ 폴백 테스트 (순수 함수): 건물 그림 하나 없음 · `art_id` 빈칸 · 하늘 / 띠 없음 · 끔 ⑤ 데이터 검증: `art_id` FK · building_art PK · 파일 이름 · 파일 있는지 (이름으로 · 겹침 오류) · tint 형식 · `strip_*` 범위 ⑥ smoke ×1 · ×3 콘솔 오류 0 · 첫 화면까지 시간 (전 → 후 — 그림 약 6MB 시작 때 읽기 [프로토만]) ⑦ 이 문서 §3 · §5 · §7 · `docs/art.md` §7 | A `b0176fa` (PR #57) · B `147e8ea` (PR #59) · C `183f214` (PR #60) |
| M7 | 터치 개편 — 강점프 = 줄어드는 링 · 터치 과녁 건물 단위 (I-23 · H-51 · H-56 · I-24) | ① 키 끔 (`mode` tap · `count_max` 0) = M6 measure · `--upgrades` **그대로** (diff 0) ② 테스트 (core): 같은 시드 + 같은 입력 = 같은 이벤트 · 링 등급 (perfect · good · early) · 첫 탭만 · 기회 도움닫기 실제 시간 (×1 · ×3 같음) · 아래 / 위 구역 · 과녁 닿기 직전 등장 · 건물 단위 끝 (수명 · 파괴 · 착지) · 추가 타 · miss_limit · perfect · PERFECT 높이 자름 ③ **×1 자동만 = 키 켜도 그대로** (ring_s + good_s = windup_s) ④ view: 링 · 과녁 화면 컷 (390 · ×1 · ×3) · [FX] 끔 = 그림 없음 · 실제 탭 ⑤ smoke ✅ (C 켬) ⑥ C `measure --touch`: **예측 모델 σ 0.08 GOOD 이상 ×1 · ×2 · ×3 모두 50 ~ 80%** · **반응 모델 과녁 ≥ 40%** · **연타 강점프 0 · PERFECT 0** · ×2 · ×3 자동 진행 변화 (기록) ⑦ 이 문서 §3 · §4 · §5 · §7 | A `1140975` (PR #65) · B `9ecc01a` (PR #66) · 링 키 `7c7c274` (PR #68) · 링 `de81232` (PR #69) |
| M7-D | 터치 다듬기 — 체인 과녁 · 링 보이게 (I-26 · H-61) | ① A · B = 지금 그대로 (measure · `--upgrades` diff 0 · `mode` building · ring 0.4 → 슬로 1.0) ② 테스트: 체인 (닿기 직전 · 1개씩 · 버팀 · 빗나감 / 시간 끝 = 끝 · 다 맞힘 = PERFECT) · `chain_max_speed` 넘으면 묶음 · **`max_speed` 넘으면 과녁 없음** · **땅에서 과녁 0개** · 계산 슬로 = 게임 결과 그대로 · ×1 · ×3 실제 시간 ③ C `--touch` (H-64): **링 GOOD 이상 ×1 · ×2 · ×3 50 ~ 80%** (σ 0.08) · **체인 ×1 1번째 ≥ 45%** · **PERFECT 묶음 > 0** · 연타 0 · ×2 · ×3 = 과녁 없음 (링만) · 손 ÷ 자동 기록 (~ 7.6배) ④ 화면 컷 (×1 링 몸 · "!" · 체인 · ×2 링만) · smoke ⑤ 이 문서 §3 · §4 · §5 · §7 | A `a65fb71` (PR #78) · B `78d98bb` (PR #79) · 테스트 `5abdcea` (PR #83) · C `dda3848` (PR #84) |
| M7-E | 체력 + 받치기 (반동) · 과녁 "받쳐!" · 운반 개미마다 돈 (I-27 · I-28 · H-66 · H-67 · H-69 · I-30 · I-32 · H-72 · H-73) | ① A · B · B2 · B3 = 지금 그대로 (measure · `--upgrades` · `--touch` diff 0) ② 테스트 (core): 받치기 (lift 식 · 감쇠 · 건물당 상한 · `lift_max_y` · 낙하 멈춤) · **반동** (하강 × `recoil_fall_mult` · 그 점프 과녁 하나) · **체인 점프 넘김** (1 → 2 → 3 / 3 · 놓침 = 1부터 · PERFECT = 마무리 1타 → 받치기) · 닿기 전 = 1타 뒤 · 못 닿고 정점 · 자동 = 매달림 끝 (타격 뒤 · 손으로 받친 매달림은 없음) · 탭 길 state · 체력 강화 · 운반 (합 = R · 시각) · 치트 · 세이브 왕복 · **테스트 = 시트 값과 상관없게** (C 켜도 그대로) ③ **C 측정 (H-73 — ✅)**: 자동 stage 8 **22.4 / 24.0분** ✅ (가장 싼 것 / 공격 우선 · 20 ~ 27) · lift 손 192px · 자동 124px ✅ · 손 stage 8 7.2분 = **손 ÷ 자동 3.1배** ✅ · **수동 > 자동 = 진행 · 후퇴로** (후퇴 손 1 · 자동 13) ✅ — **손 60분 잔해 95,650 = 자동 +9%** (B 176,640에서 줄어듦 — 받치면 그 점프 타격 끝 · H-73 ①) · 체인 ×1 1 / 2 / 3번째 **56 / 56 / 53%** ✅ (≥ 45 · ≥ 40) · 연타 강점프 0 · 과녁 연타 0 / 270 ✅ · 헛점프 29% (받치기 없을 때 34%) · 아슬 2% · 맞으며 깬 판 9 ~ 11% (기록만 → M8) · 단일 강화 퇴보 0건 · 받치기 1번 = 건물 공중 약 +1.4초 ④ 화면 컷 (실제 플레이 순서 — L-04): 새로 시작 → 첫 과녁 (약 6초 · 손가락 "눌러!" · 1 / 3) · 받친 순간 (건물 올라감 · 개미 반동) · ×2 "과녁 ×1" · 그림 사본을 넣으면 그림 과녁 · smoke ⑤ 이 문서 §3 · §4 · §5 · §7 | A `aa70930` (PR #91) · B `49f0967` (PR #93) · B2 `6f296a3` (PR #98) |
| M8 | 층 건물 + 섞어 나오기 (I-25 · H-62) | ① A · B = 지금 그대로 (풀 = 지금 건물 · 1층 · 흔들기 · 연달아 0 → measure · `--upgrades` · `--touch` · `--defend` diff 0) ② 테스트 (core): 층 HP 나눔 (합 = HP · 나머지 1층) · 아래층부터 · 넘친 데미지 버림 · floorBreak · 지붕 = destroy · 착지 = 남은 층 합 · 풀 비중 · 층수 범위 · 고를 게 없으면 안 뽑음 · 흔들기 범위 · 연달아 · 같은 시드 = 같은 결과 ③ **C 측정 (H-81 — ✅ · 시드 5개 평균 + 가장 느린 시드)**: 자동 stage 8 **23.9 / 23.6분** ✅ (가장 느린 시드 25.4 ≤ 30) · **맞으며 깬 판 자동 17%** ✅ (≥ 10 · 손 6%) · 후퇴 자동 15.6 · 손 1.2 ✅ (< 20 · < 3) · 버려진 데미지 8% ✅ (≤ 10) · 층당 타수 5.5 · 손 ÷ 자동 3.3배 ✅ · 체인 셋째 54% ✅ · 층수 1 / 2 / 3 / 4 = 27 / 22 / 26 / 25% · 연타 강점프 0 (`--defend --seeds 5` · `--floors`) ③-2 **다음 건물 섞기 (I-34)**: 자동 stage 8 **22.7 / 20.9분** ✅ (가장 느린 시드 24.3 ≤ 30) · 맞으며 깬 판 자동 15% ✅ (손 6%) · 후퇴 자동 15.2 · 손 1.2 ✅ · 버려진 데미지 9% ✅ · 층당 타수 5.2 · 손 ÷ 자동 3.3배 ✅ · 체인 셋째 53% ✅ · 층수 1 / 2 / 3 / 4 = 23 / 24 / 24 / 29% · **단일 강화 퇴보 0건** (H-82 기준) ④ 화면 컷 (실제 플레이 순서 — 쌓기 주택 · 자르기 · 층 깨짐 · 위층 내려앉음 · HP 바 층 칸 · 키 큰 건물 HUD) · smoke ⑤ 이 문서 §3 · §4 · §5 · §7 | A `fe0a750` (PR #111) · seeds `98fe340` (PR #112) · B `9115f0b` (PR #113) |
| M8-D | 층 손맛 (H-84 · H-85) — view · fx만 | ① A (키 · 칸) = core · measure 4종 diff 0 · 새 키 · 칸은 읽는 코드 없음 (B) — 지금 층 깨짐 연출이 읽는 값 3개만 화면이 조금 바뀜 (흔들림 0.09 → 0.12초 · 조각 4 → 6 · 내려앉음 0.12 → 0.11초) ② B: **core 안 바뀜** — measure 기본 · `--upgrades` · `--defend --seeds 5` · `--floors` = main과 diff 0 · 테스트 (view 순수 함수): 층 금 단계 (경계값) · 층 세기 (k = 1 · 2 · 3) · 가장 센 층 < 파괴 (시트 값) · 층 파편 그림 고르기 (칸 → 건물 파편 → 도형) ③ 화면 컷 (실제 플레이 순서 · L-04): 주택 3층 (쌓기) 금 1 → 2단계 → 1층 판 2조각 → 털썩 (눌림 · 튐) → 2층 (더 셈) → 지붕 큰 와르르 · 자르기 (빵집) · 도형 각 1 · ×1 · ×3 ④ test · typecheck · data:check · build · smoke ⑤ 이 문서 §3-4 · §3-5 · §5 · §7 | A `plan/m8d-keys` · B `m8d-floor-feel` |
| M8-W | 줄줄이 웨이브 (I-35 · H-88) — 건물 줄 · 받치기 무게 합침 · 웨이브 연쇄 보너스 · 착지 = 웨이브 끝 | ① A (키 · 칸 꺼진 채) · B (core · view) = 지금 그대로 (measure 기본 · `--upgrades` · `--defend --seeds 5` · `--floors` diff 0) ② 테스트 (core): 줄 자리 (gap) · 맨 아래 깨짐 → 다음이 바로 맨 아래 · 착지 = 웨이브 끝 (위 사라짐 · 깬 수 아님) · 무게 합 lift · 연쇄 수 · 보너스 정수 · 상한 · 웨이브 크기 난수 (spawn 스트림 · 고를 게 없으면 안 뽑음) · 클리어 · 후퇴 = 줄 비움 · 꺼진 채 = 이벤트 · 시각 같음 ③ **C 측정 (시드 5개 · H-79 — ✅)**: 자동 st 8 **22.4 / 23.9분** ✅ (가장 느린 시드 26.5 ≤ 30) · **손 맞으며 깬 판 10 ~ 11%** ✅ (≥ 10) · **손 후퇴 4.8 ~ 5.8** ✅ (> 1) · 손 ÷ 자동 2.7 ~ 2.8배 ✅ · 체인 셋째 73 ~ 75% ✅ (≥ 40) · 강화 다 산 시각 자동 32분 · 손 18.6분 (끔 37 · 27) · 연쇄 평균 손 3.3 (최대 6) · `--upgrades` 퇴보 0건 (`--defend --seeds 5` · `--floors` · `--upgrades`) ④ 화면 컷 (실제 플레이 순서): 우르르! → 줄 → 연쇄 ×2 · ×3 → 착지로 웨이브 끝 → 숨 고르기 · ×1 · ×3 · smoke ⑤ 이 문서 §3 · §4 · §5 · §7 | A `plan/m8w-keys` · B `m8w-stack` · C `plan/m8w-on` |
| M10 | 일개미 강화 + 굴 앞 더미 (I-31 · H-92) | ① A (키 · 문구 · 꺼진 채) · B (core · view) = 지금 그대로 (measure 기본 · `--upgrades` · `--defend --seeds 5` · `--floors` diff 0) ② 테스트 (core): 더미 += 보상 · 번호 순 왕복 · 짐 = min(C, 더미) · 왕복 절반 deposit (floor · 재화량 %) · 빠르기 % 왕복 · 숫자 강화 = 바로 한 마리 더 · 더미 버리지 않음 (기절 · 후퇴) · 세이브 `pile` (짐 포함 · 옛 세이브 = 0) · 꺼진 채 = 이벤트 · 시각 같음 ③ **C 측정 (시드 5개)**: 자동 st 8 **24.1 / 22.8분** ✅ · 가장 느린 시드 27.0 ✅ · 손 맞으며 깬 판 **9 ~ 10%** ⚠ (공식 9 · 쓸기 10 — 기준 ≥ 10 딱 아래) · 손 후퇴 6.4 ~ 7.2 ✅ · 수동 > 자동 ✅ (2.5 ~ 2.8배) · **더미 300 처음 = 스테이지 6 ~ 11** ✅ (≥ 4) · 강화 다 산 시각 36.8 / 35.1 / 20.8분 (끔 32 / 32 / 18.6) · 더미 ≥ 300 시간 0.1 ~ 0.2분 · 퇴보 0건 ④ 화면 컷 (실제 플레이 순서 — 전투 → [굴] 점 → 개미굴 화면 강화 → 돌아옴 · 띠 더미 작음 → 큼 · 일개미 빈손 / 짐 · "+N") · smoke ⑤ 이 문서 §3 · §4 · §5 · §7 | A `plan/m10-keys` · B `m10-pile` · C `plan/m10-on` |
| M9 | 높이 연출 · 신기록 — 줄인 안 (I-29 · H-91 · H-95) | ① A (키 · 문구 꺼진 채) · B (core · view) = 지금 그대로 (measure 기본 · `--upgrades` · `--defend --seeds 5` · `--floors` diff 0) ② 테스트 (core): 완벽 점프 천장 (ceiling_y) · 카메라 목표 = max(0, 머리 − follow_line) · 빈칸 = 0 · 신기록 (min_step 문턱 · 보너스 round · 유한 횟수) · 세이브 `best_height` (옛 세이브 = 0) · 과녁 자리 · 탭 = 카메라 목표 기준 · 꺼진 채 = 이벤트 · 시각 같음 ③ **C 측정 (시드 5개 — `--defend --seeds 5` ⑤)**: 자동 · 손 결과 = M10 C 그대로 ✅ (자동 **24.6 / 23.2분** — M10 24.1 / 22.8 · 가장 느린 시드 26.8 · 손 8.9분 · 맞으며 깬 판 손 10% · 후퇴 손 6.2 · 체인 셋째 75% · `--floors` 23.8 (M10 23.4) · `--upgrades` 퇴보 0건 · 보너스 0이면 자동 숫자 M10과 같음 = 천장 · 카메라는 결과를 안 바꿈) · 손 완벽 점프 머리 > 1 ✅ (최고 1.12 · 371번 중 5번) · 신기록 자동 3번 · 손 4.6번 · 보너스 합 자동 63 · 손 111 (60분 잔해의 0.04%) · **카메라 ≥ 0.1 시간 손 0.8% · 자동 0%** (완벽 점프 86%가 머리 0.7 전에 건물에 닿음) ④ 화면 컷 (실제 플레이 순서): 완벽 점프 → 카메라 오름 → 위 줄 보임 → 내려옴 · 최고 높이 선 · "신기록!" · ×1 · ×3 (어지러움) · smoke ⑤ 이 문서 §3 · §4 · §5 · §7 | A `plan/m9-keys` · B `m9-camera` · C `plan/m9-on` |
| M11 | 탑 건물 — 보너스 관문 (I-36 · H-98) | ① A (키 · 문구 꺼진 채) · B (core · view) = 지금 그대로 (measure 기본 · `--upgrades` · `--defend --seeds 5` · `--floors` diff 0) ② 테스트 (core): N번째 클리어마다 · 단독 1채 (난수 안 씀) · HP · 무게 · 낙하 · 잔해 % 정수 · 착지 상한 · 실패 = 클리어 (보너스 없음) · 쓰러짐 = 후퇴 그대로 · 후퇴 = 대기 탑 취소 · 꺼진 채 = 이벤트 · 시각 같음 ③ **C 측정 (시드 5개)**: 자동 st 8 20 ~ 27 · 가장 느린 시드 ≤ 30 (**시드별 5개 따로** — 넘으면 이유 + 값 제안) · 손 맞으며 깬 판 ≥ 10% · 수동 > 자동 · 체인 셋째 ≥ 40% · 퇴보 0 · 탑 깸 자동 · 손 · 탑 착지 → 쓰러짐 · **한 시간 잔해 수입 (M9 C 대비 % — 자동 · 손) · 강화 다 산 시각** — **C 측정 (낙하 65% — H-99 · `--defend --seeds 5` ⑥)**: 자동 **24.2 / 22.3분** (탑 끔 24.6 / 23.2) · **가장 느린 시드 26.6 ✅** (시드별 자동 싼 25.9 / 25.7 / 20.4 / 26.6 / 22.5 · 공격 17.8 / 23.5 / 23.4 / 24.3 / 22.4) · 손 8.9분 · 맞으며 깬 판 손 10% · 체인 셋째 72% · `--upgrades` 퇴보 0건 · `--floors` 23.5 · 탑 시간당 자동 24 · 25채 · 손 38채 · 탑 깸 자동 80 / 72% · 손 95% · 탑 착지 → 쓰러짐 자동 0.2 / 1.2 · 손 0.4 · 한 시간 수입 (탑 끔 대비) 자동 +0.2 / +0.5% · 손 −2.5% · 강화 다 산 자동 34.5 / 34.2분 (끔 35.3 / 35.0) · 손 21.0 (20.9) — 시작값 70% 비교: 자동 **26.8 / 24.3분** (탑 끔 24.6 / 23.2) · **가장 느린 시드 33.1 ❌** (시드 7 공격 우선 — 시드별 자동 싼 24.2 / 29.4 / 23.7 / 27.6 / 29.0 · 공격 25.7 / 33.1 / 18.7 / 23.3 / 20.6) · 손 8.4분 · 맞으며 깬 판 손 12% · 체인 셋째 74% · `--upgrades` 퇴보 0건 · 탑 시간당 자동 23채 · 손 39채 · 탑 깸 자동 52 / 49% · 손 91% · 탑 착지 → 쓰러짐 자동 2.0 / 1.8 · 손 0.6 · 한 시간 수입 자동 −11.5 / −7.2% · 손 −1.5% · 강화 다 산 자동 38.4 / 37.0분 (끔 35.3 / 35.0) · 손 20.7 (21.2) · 이유 = 자동은 탑을 절반만 깨고 (낙하 70%에서도 ×2 HP) 깨지 못한 탑 10초가 그대로 빠짐 + 착지 상한 데미지 = 체력 깎임 → 다음 스테이지 후퇴가 늘어남 → 65% (H-99) — 비교: 60% = 깸 자동 93% (관문 의미 약함 · 맞으며 깬 판 손 8%) · 보상 400% = 느린 시드 그대로 33.1 · 4번마다 = 가장 느린 32.3 ④ 화면 컷: 경고 → 올려다보기 → 층 와르르 → 탑 와르르 · 실패 착지 · ×1 · ×3 · HP 바 · 과녁이 탑 판정 폭에 맞는지 (#87 README) · smoke ⑤ 이 문서 §3 · §4 · §5 · §7 | A `plan/m11-keys` · B `m11-tower` · C `plan/m11-on` |
| M12 | 오프라인 보상 (I-37 · 대표 Q1 ~ Q5 추천대로) | ① A (키 · 문구 · 열 꺼진 채) · B (core · view) = 지금 그대로 (measure 기본 · `--upgrades` · `--floors` · `--defend --seeds 5` diff 0) ② 테스트 (core): 식 (made · 지갑 · 더미 floor) · 최대 시간 · carry_on 끔 = 전부 지갑 · 운반 상한이 걸리면 더미로 · 9 이상 스테이지 = 마지막 행 · 도전 중 저장 = 도전 전 스테이지 · 꺼짐 = 그대로 · (view 규칙 — 순수 함수로 빼서 테스트): 시계 뒤로 = 0 + saved_at 고침 · min_away_s 미만 = 없음 · 옛 세이브 (saved_at 없음) = 0 · 받기 전 새로고침 · 연타 = 한 번만 · 숨김 → 보임 = 한 번만 ③ **C 측정 (시드 5개 · `measure --offline`)**: 스테이지별 수입 /분 (줄지 않게) · 1 · 4 · 8시간 표 (만든 · 지갑 · 더미 · 지갑 ÷ 자동 1시간 지갑 — 기준 8시간 2 ~ 4배) · 일개미 강화 없음 vs 다 삼 · 돌아와 더미 나르는 시간 (지금 값 = 0초 — Q2) · 강화 다 산 시각 = 보고만 (기준에서 뺌 Q1 `[프로토만]`) — **C 측정 (`measure --offline` · 시드 5 · max 8 · 50%)**: /분 측정 345 · 520 · 450 · 519 · 724 · 925 · 674 · 2700 (머문 분 4 · 6 · 14 · 21 · 29 · 53 · 87 · 386 — 3 · 7 = 자동이 막혀 후퇴 · 반복하는 시간) → 시트 줄지 않게 · 30분 자동 뒤 (스테이지 11 ~ 18) 1 · 4 · 8시간 = 지갑 +129,604 · 518,404 · **1,036,804** = 자동 1시간 지갑의 **0.5 · 2.0 · 4.0배** ✅ (= 시간 × 50% — 운반 상한이 안 걸리면 식 그대로) · 더미 남김 0 · 강화 다 산 = 돌아오자마자 (30.0분 · 안 비우면 34.5 — 강화 전부 값 합 66,789 = 자동 약 25분어치 · Q1 보고만) · 일개미 강화 없음 1,500 /분 · 100% vs 다 삼 9,000 /분 · 160% = **1.6배** (재화량만 — 오프라인 생산 1,350 /분 < 운반 1,500 /분 · Q2) · 돌아와 나를 더미 **0초** (Q2 — 측정 불가로 보고) · `--upgrades` 퇴보 0건 · 4종 = 꺼진 채와 같음 (오프라인은 전투 결과를 안 바꿈) ④ 화면 컷: 돌아옴 → 팝업 → 받기 → (더미 쏟아짐) → 일개미 · 최대 시간 · 짧게 비움 (팝업 없음) · smoke ⑤ 이 문서 §1 · §3 · §4 · §5 · §7 | A `plan/m12-offline-keys` · B `m12-offline` · C `plan/m12-offline-on` |
