# Asset contract

Every reference in the site points at these exact paths. Replace the file, keep the name, and the
site picks it up with no code change.

## Six companion images — `public/assets/`

| File | What it must be | Retina export | CSS display box | Pivot (`transform-origin`) | Current state |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `mr-logo.png` | Interlocking MR robotic linkage monogram with emerald checkmark (header logo + favicon) | 512 × 512 | 42 × 42 (header) | `50% 50%` | placeholder |
| `humanoid-happy.png` | Chibi humanoid QA assistant waving (cyan eyes, emerald core) | 520 × 640 | 245 × 305 | `50% 92%` | placeholder |
| `humanoid-alert.png` | Same humanoid reacting to a caught defect (amber eyes, `!` core) | 520 × 640 | 245 × 305 | `50% 92%` | placeholder |
| `drone-happy.png` | Round scanner micro-drone, happy crescent cyan eyes, twin rotors | 480 × 400 | 205 × 170 | `50% 50%` | placeholder |
| `drone-alert.png` | Same drone, wide amber eyes, `!` halo | 480 × 400 | 205 × 170 | `50% 50%` | placeholder |
| `robotic-arm-cute.png` | Cel-shaded robotic inspection arm with stamping gripper | 560 × 560 | 250 × 250 | `65% 90%` | placeholder |

The placeholders are plain grey cards with a dashed border, carrying the filename and the pixel size
in small type. They are not characters, not a logo, and not an approximation of either. They exist
only so the layout, the choreography and the timing can be reviewed.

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
