# Asset contract

Every reference in the site points at these exact paths. Replace the file, keep the name, and the
site picks it up with no code change.

## Six companion images — `public/assets/`

| File | What it must be | Retina export | CSS display box | Pivot (`transform-origin`) | Current state |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `mr-logo.png` | Interlocking MR robotic linkage monogram with emerald checkmark (header logo + favicon) | 512 × 512 | 42 × 42 (header) | `50% 50%` | real |
| `humanoid-happy.png` | Chibi humanoid QA assistant waving (cyan eyes, emerald core) | 640 × 640 | 245 × 305 (`contain`) | `50% 92%` | real |
| `humanoid-alert.png` | Same humanoid reacting to a caught defect (amber eyes, `!` core) | 640 × 640 | 245 × 305 (`contain`) | `50% 92%` | real |
| `drone-happy.png` | Round scanner micro-drone, happy crescent cyan eyes, twin rotors | 560 × 560 | 205 × 170 (`contain`) | `50% 50%` | real |
| `drone-alert.png` | Same drone, wide amber eyes, `!` halo | 560 × 560 | 205 × 170 (`contain`) | `50% 50%` | real |
| `robotic-arm-cute.png` | Cel-shaded robotic inspection arm with stamping gripper | 640 × 640 | 250 × 250 (`contain`) | `65% 90%` | real |

All six are the real cel-shaded sprites on transparent square canvases. The display boxes stay as the
rigging table sets them and each image is drawn with `object-fit: contain`, so the art keeps its own
aspect ratio inside its box and is never stretched.

`og-default.png` (1200 × 630) is a typographic social card, not a logo.

## Four project icons — `public/assets/icons/`

| File | Project |
| :--- | :--- |
| `pytest-qatouch.svg` | pytest-qatouch |
| `utasks.svg` | UTasks |
| `background-run-and-test.svg` | background_run_and_test |
| `ur10-pick-and-place.svg` | UR10 Pick and Place |

These four are the real icons from the asset kit, drawn on a 48 × 48 viewBox and displayed at 44 px
on the cards and 52 px on the case-study header.

## Choreography the sizes feed

| State | Timing | What moves |
| :--- | :--- | :--- |
| 01 Idle hover | 0.0s – 2.2s | drone bobs (`-10px`, `±2deg`), humanoid breathes (`scaleY 1.015`), arm rests; pointer drives per-layer parallax |
| 02 Active scan | 2.2s – 4.8s | cyan cone (`#38BDF8`) sweeps across the inspection card |
| 03 Bug spotted | 4.8s – 7.1s | card turns amber (`#F59E0B`, `DEFECT DETECTED [!]`), happy sprites cross-fade to alert over 150ms, arm pivots `rotate(9deg) translateY(-10px)` and lifts the card aside |
| 04 Verified pass | 7.1s – 9.8s | card resolves to emerald (`#10B981`, `VERIFIED // PASS`), happy sprites return with an emerald glow, cycle restarts |

Clicking the card, or the **Simulate Bug Catch** button, jumps straight to state 03.
