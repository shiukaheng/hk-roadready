# HK RoadReady — delivery report

**Delivery date:** 2026-12-26  
**App type:** static, mobile-first HTML/CSS/JavaScript; no framework, package install, build step, account or remote runtime dependency  
**Entry point:** `index.html` at archive/repository root  
**Curriculum:** 18 modules, 126 cards (67 multiple-choice quizzes and 59 flashcards), 22 inline SVG diagrams

HK RoadReady is an independent study aid, not an official Transport Department (TD) product. Current legislation and TD instructions take precedence. Legal and numerical content was checked against the official sources below on 2026-12-26.

## Run the app

- **Local file:** open `index.html` directly in a modern browser. `content/cards.js` is an exact generated JavaScript representation of `content/cards.json`, so cards also load under `file://`, where browser JSON fetches are commonly blocked.
- **HTTP:** from the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/`.
- **GitHub Pages:** all asset paths are relative, so the site works at a project subpath without configuration.
- There are no remote fonts, scripts, styles, images, analytics, API calls or runtime JSON fetches. TD source pages open only when the user deliberately selects a source link.

## Application delivered

- Study home with due-today count, remaining new-card allowance, study-day streak, daily target and a single start/continue action.
- Daily queue with due reviews first, followed by a bounded number of new cards.
- Flashcards and three-option multiple-choice quizzes, answer feedback, TD source links and Again/Hard/Good/Easy grading.
- Persistent deck state and resumable sessions, including selected answer and revealed state.
- Eighteen browsable visual lessons with module-level card/quiz sessions.
- Curriculum progress screen with introduced/mature totals, due totals and per-module progress.
- Twenty-two accessible inline SVG diagrams, including road markings, signs, mirrors/blind spots, hill starts, three parking formats, reversing, turning, roundabout priority and junction/crossing priority.
- Large touch targets, one-handed bottom navigation, safe-area padding, keyboard focus styles and no hover-dependent controls.
- Browser-local reset control. No data leaves the device.

## Official curriculum research

The principal official references were TD’s **Road Users’ Code (June 2020 edition)**, the current **Guide to Private Car and Light Goods Vehicle Driving Test**, **Part A Test (Written Test)** materials, learner-licence conditions and current road-safety pages. The June 2020 Code was overlaid with current TD requirements where later rules changed it, especially child restraints and mobile-device placement.

Canonical references:

- Road Users’ Code landing page: https://www.td.gov.hk/en/road_safety/road_users_code/index.html
- Road Users’ Code PDF: https://www.td.gov.hk/filemanager/en/content_172/road_users_code_2020_eng.pdf
- Guide to Private Car and Light Goods Vehicle Driving Test (2025-11 PDF): https://www.td.gov.hk/filemanager/en/publication/guide%20to%20private%20car%20and%20light%20goods%20vehicle%20driving%20test_eng_202511.pdf
- Part A Test (Written Test): https://www.td.gov.hk/en/public_services/licences_and_permits/driving_test/wt/index.html
- Scope of Written Tests: https://www.td.gov.hk/en/public_services/licences_and_permits/driving_test/wt/sowt/index.html
- Sample written-test questions: https://www.td.gov.hk/en/public_services/licences_and_permits/driving_test/wt/sq/index.html
- Child Restraining Devices supplement, July 2026: https://www.td.gov.hk/filemanager/en/content_5216/Supplementary%20to%20RUC_Updated%20on%20CRD_r_EN.pdf
- Mobile Telecommunications Devices supplement, July 2026: https://www.td.gov.hk/filemanager/en/content_5216/Supplementary%20to%20RUC_Updated%20on%20MTD_r_EN.pdf

The app’s 18 modules are an editorial organisation of the official topic material, not an official TD weighting. The practical guide describes the reverse S/L-space assessment; parallel, angle and bay parking are clearly presented as practice formats rather than separately published TD test categories. The guide is reference-only and current test instructions prevail.

## Sources and card count per module

Every card also carries its own supporting TD URL in `content/cards.json`. The table maps each lesson/module and its card topics to the official TD sources used.

| Module | Cards | TD sources used |
|---|---:|---|
| Road rules & priorities | 7 | [On the Road](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/on_the_road_/index.html); [Overtaking](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/overtaking_/index.html); [Junctions](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/junctions_/index.html); [Signals](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_8_the_language_of_the_road/signals_/index.html); [Other Road Users](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/other_road_users_/index.html); [Before Moving Off](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/before_moving_off_/index.html) |
| Traffic signs — regulatory, warning, guide and parking | 7 | [Signing System](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_8_the_language_of_the_road/the_signing_system_/index.html); [Where Not to Stop](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/where_not_to_stop_/index.html); [Where to Park](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/where_to_park_/index.html) |
| Road markings & signals | 7 | [Double White Lines](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/double_white_lines_/index.html); [Where Not to Stop](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/where_not_to_stop_/index.html); [Traffic Lights](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_8_the_language_of_the_road/traffic_lights_for_drivers_and_riders/index.html); [Traffic Light Junctions](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/traffic_light_junctions_/index.html) |
| Vehicle controls & checks | 7 | [Safety Checks](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/safety_checks_/index.html); [Before Moving Off](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/before_moving_off_/index.html); [On the Road](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/on_the_road_/index.html); [Driving Test Guide](https://www.td.gov.hk/filemanager/en/publication/guide%20to%20private%20car%20and%20light%20goods%20vehicle%20driving%20test_eng_202511.pdf) |
| Mirrors & blind spots | 7 | [Before Moving Off](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/before_moving_off_/index.html); [On the Road](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/on_the_road_/index.html); [Cyclists](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/cyclists_/index.html); [Other Road Users](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/other_road_users_/index.html); [Driving Test Guide](https://www.td.gov.hk/filemanager/en/publication/guide%20to%20private%20car%20and%20light%20goods%20vehicle%20driving%20test_eng_202511.pdf) |
| Hill starts & handbrake | 7 | [Driving Test Guide](https://www.td.gov.hk/filemanager/en/publication/guide%20to%20private%20car%20and%20light%20goods%20vehicle%20driving%20test_eng_202511.pdf); [Narrow Roads / Steep Hills](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/narrow_roads_/index.html); [Parking](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/parking/index.html) |
| Parking — parallel, angle and bay | 7 | [Driving Test Guide](https://www.td.gov.hk/filemanager/en/publication/guide%20to%20private%20car%20and%20light%20goods%20vehicle%20driving%20test_eng_202511.pdf); [Where to Park](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/where_to_park_/index.html); [Parking](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/parking/index.html); [On the Road](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/on_the_road_/index.html) |
| Reversing | 7 | [On the Road](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/on_the_road_/index.html); [Expressways and Trunk Roads](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/expressways_and_trunk_road_/index.html) |
| Turning & turnabout | 7 | [Junctions](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/junctions_/index.html); [On the Road](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/on_the_road_/index.html); [Driving Test Guide](https://www.td.gov.hk/filemanager/en/publication/guide%20to%20private%20car%20and%20light%20goods%20vehicle%20driving%20test_eng_202511.pdf) |
| Roundabouts | 7 | [Road Users’ Code — Roundabouts](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/roundabouts_/index.html); [Safe Motoring Guide — Roundabouts](https://www.td.gov.hk/en/road_safety/safe_motoring_guides/tips_on_driving_through_roundabouts/index.html) |
| Junctions & crossings | 7 | [Stop and Give Way Junctions](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/stop_and_give_way_junctions_/index.html); [Traffic Light Junctions](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/traffic_light_junctions_/index.html); [Zebra Crossings](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/zebra_crossings_/index.html); [Green Man Crossings](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/green_man_crossing_/index.html) |
| Pedestrians, cyclists & trams | 7 | [Pedestrians](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/pedestrians_/index.html); [Cyclists](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/cyclists_/index.html); [Other Road Users](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/other_road_users_/index.html) |
| Night driving | 7 | [Bright Sunlight / Driving at Night](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/bright_sunlight_/index.html); [Driving](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/driving_/index.html) |
| Rain & fog | 7 | [Rain, Fog, Wind](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/rain_fog_wind_/index.html); [How Fast](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/how_fast_/index.html) |
| Speed limits & stopping distance | 7 | [How Fast](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/how_fast_/index.html); [Stopping Distance](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/stopping_distance_/index.html) |
| Drink, drugs & mobile devices | 7 | [Driving](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/driving_/index.html); [Drink-Driving is a Criminal Offence](https://www.td.gov.hk/en/road_safety/safe_motoring_guides/drink_driving/drink_driving_is_a_criminal_offence/index.html); [Drug Driving Offences](https://www.td.gov.hk/en/road_safety/safe_motoring_guides/drug_driving/index/drug_driving_offences/index.html); [Mobile Telecommunications Devices](https://www.td.gov.hk/en/road_safety/mtd/index.html); [July 2026 MTD supplement](https://www.td.gov.hk/filemanager/en/content_5216/Supplementary%20to%20RUC_Updated%20on%20MTD_r_EN.pdf) |
| Seat belts & child seats | 7 | [Child Restraining Devices](https://www.td.gov.hk/en/road_safety/crd/index.html); [July 2026 CRD supplement](https://www.td.gov.hk/filemanager/en/content_5216/Supplementary%20to%20RUC_Updated%20on%20CRD_r_EN.pdf); [Seat Belts](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_5_for_all_drivers/seat_belts_/index.html) |
| Documents, private practice, tests & licence classes | 7 | [Part A Written Test](https://www.td.gov.hk/en/public_services/licences_and_permits/driving_test/wt/index.html); [Non-commercial Driving Test](https://www.td.gov.hk/en/public_services/licences_and_permits/driving_test/driving_test_of_noncommercial_vehicles/index.html); [Learner-licence conditions](https://www.td.gov.hk/filemanager/en/publication/conditions%20imposed%20with%20issue%20of%20ldl%20%28eng%29_oct%202017.pdf); [Probationary Driving Licence Scheme](https://www.td.gov.hk/en/public_services/licences_and_permits/driving_licences/how_to_apply_for_a_driving_licence/appendix_b/index.html); [Driving Test Guide](https://www.td.gov.hk/filemanager/en/publication/guide%20to%20private%20car%20and%20light%20goods%20vehicle%20driving%20test_eng_202511.pdf); [TD557 licence classes](https://www.td.gov.hk/filemanager/common/td557_e-fillable_eng.pdf); [Full-licence procedures](https://www.td.gov.hk/en/public_services/licences_and_permits/driving_licences/how_to_apply_for_a_driving_licence/procedures_for_obtaining_a_full_driving_licence_wi/index.html) |
| **Total** | **126** | **18 modules; 7 cards per module** |

## Spaced-repetition scheduler

`scheduler.js` is a DOM-free SM-2-inspired scheduler. The same file runs in the browser and under Node for deterministic tests.

### Stored state

Each card’s record in `localStorage` contains:

- `due`: ISO timestamp;
- `interval`: scheduled days (zero for a short Again step);
- `ease`: ease factor, initially 2.5, clamped to 1.3–3.2;
- `lapses`: number of Again grades;
- `streak`: consecutive successful grades for that card;
- `lastStudied`: ISO timestamp;
- `reps`: total grades.

All deck state, the active session, daily counters, study days and settings are stored under the key `hk-roadready-v1`. File, localhost and GitHub Pages origins have separate browser storage, as normal for `localStorage`.

### Queue order and daily bound

1. Due means `due <= now`; due cards are sorted oldest-due first.
2. New means the card has no `lastStudied` value.
3. The home queue appends at most `max(0, dailyNewTarget - newCardsIntroducedToday)` new cards. The target is adjustable from 0 to 30 and defaults to 10.
4. Again is scheduled ten minutes ahead and is not immediately reinserted into the active queue, allowing a session to finish.
5. A module-practice queue also permits extra review of already-introduced, not-yet-due cards after its due cards. New cards remain bounded by the same daily allowance.

### Grade rules

| Grade | New/learning interval | Later interval | Ease/lapse behaviour |
|---|---|---|---|
| Again | 10 minutes; `interval = 0` | 10 minutes; reset interval | ease −0.20 (minimum 1.3), lapses +1, card streak reset |
| Hard | 1 day | max(1 day, round(previous interval × 1.2)) | ease −0.15 (minimum 1.3) |
| Good | 1 day | 3 days after a 1-day interval; otherwise round(interval × ease) | ease unchanged |
| Easy | 4 days | round(interval × ease × 1.3) | ease +0.15 (maximum 3.2) |

Successful grades increment the card streak. Any grade increments `reps` and updates `lastStudied`. A study-day streak counts consecutive local calendar days with study activity; it remains intact through the current day if the most recent study day was yesterday.

## Quality-gate evidence

The following checks were executed successfully after the final content and visual corrections:

```sh
node tests/sync-content.cjs
node tests/scheduler.cjs
node tests/content.cjs
python3 -m http.server 8765 --bind 127.0.0.1
node tests/browser.cjs
node tests/diagrams.cjs
```

The two browser scripts use development-only Playwright tooling; Playwright is not an app dependency and is excluded from `repo.tar.gz`. In the delivery environment the scripts were run with `PLAYWRIGHT_BROWSERS_PATH=/work/hk-driving-app/.tools/browsers` and the locally extracted browser-library path. No system browser or runtime package is needed to use the static site.

Verified results:

- HTTP `index.html` loaded successfully and `content/cards.json` returned HTTP 200 with 126 cards.
- A fresh 10-card daily session was completed in headless Chromium.
- A new card graded Good received a future due timestamp and a one-day interval.
- Again produced a ten-minute future due timestamp and incremented lapses.
- Easy produced a four-day interval; Hard, ease limits, streaks, repetitions and JSON persistence were also unit-tested.
- Queue tests proved oldest-due reviews first, then the exact remaining new-card allowance; an injected overdue licensing card led a browser queue ahead of new cards.
- Quiz selection, answer reveal, correct feedback, all grade controls and session completion were exercised.
- Save/exit, reload, continue-session, new-target persistence and file-origin persistence were exercised.
- `file:///work/hk-driving-app/index.html` loaded all 126 cards and completed a persisted Easy review without HTTP.
- All 18 lesson modules and all 18 progress-map rows were found; module expand/collapse and lesson SVGs were exercised.
- Visible buttons, inputs, summaries and source links passed a 48 CSS-pixel minimum target audit at 320 px and 390 px widths; no horizontal overflow was found.
- Zero JavaScript/browser errors, zero HTTP error responses and zero external network requests were observed.
- `content/cards.js` exactly matches canonical `content/cards.json`; all quiz schemas, answer indices, module counts, source domains and diagram references passed validation.
- All 22 SVGs rendered in the diagram contact sheet and were visually reviewed.

Screenshots are included under `evidence/`:

- `final-home-mobile.png`
- `final-quiz-mobile.png`
- `final-lesson-mobile.png`
- `final-progress-mobile.png`
- `final-complete-mobile.png`
- `final-local-file.png`
- `final-diagrams.png`

## Archive layout

`repo.tar.gz` contains the site directly at its root, not inside a parent directory:

```text
index.html
styles.css
app.js
scheduler.js
diagrams.js
content/cards.json
content/cards.js
content/modules.js
tests/...
evidence/...
report.md
```

Development browser binaries, npm tooling, scaffold screenshots and the archive itself are excluded.

## Enable GitHub Pages

No GitHub push was performed as part of this delivery. To publish the archived site:

1. Create a GitHub repository and place the archive contents in its root, including `index.html`.
2. Push the desired branch, normally `main`.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Select **main** and **/(root)**, then save. A GitHub Actions/build workflow is not required.
6. Wait for deployment and open `https://<owner>.github.io/<repository>/`.
7. Run one study card and reload to confirm storage on the deployed origin. Progress is browser- and origin-specific and does not synchronise between devices.
