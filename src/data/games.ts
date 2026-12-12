/**
 * The four QA games: metadata only. Each game's behaviour lives in its own
 * component under src/components/games/, so one can be dropped by deleting its
 * component and its entry here.
 */
export interface GameMeta {
  slug: string;
  name: string;
  tagline: string;
  teaches: string;
  how: string[];
}

export const games: GameMeta[] = [
  {
    slug: 'bug-hunt',
    name: 'Bug Hunt',
    tagline: 'Six defects hidden in a mock app screen. Find them before the clock runs out.',
    teaches:
      'Reading a screen the way a tester reads it: an impossible date, a misspelled priority, a negative estimate, progress above 100%, a duplicated button, and a wrong total.',
    how: [
      'Click any defect directly on the mock screen (or press Start Hunt) to start the 45-second clock.',
      'Each defect you catch gets fixed live on the screen. A wrong click costs three seconds.',
      'The run ends when all six defects are caught or the clock reaches zero.',
    ],
  },
  {
    slug: 'flaky-or-real',
    name: 'Flaky or Real?',
    tagline: 'Eight failures from a nightly run. Decide which are flakes and which are real defects.',
    teaches:
      'Triage. The difference between a test that is racing the UI and a product that is actually broken, and why the distinction changes who has to fix it.',
    how: [
      'Press start to see the first failure.',
      'Call it: flake or real defect.',
      'Read why, then move to the next one. Eight in total.',
    ],
  },
  {
    slug: 'boundary-breaker',
    name: 'Boundary Breaker',
    tagline: 'A quantity field takes whole numbers from 1 to 100. Pick the values that break it.',
    teaches:
      'Boundary value analysis: the values just outside a range, the wrong types that look numeric, and the ones that only look wrong.',
    how: [
      'Read the spec on the card.',
      'Select every value a correct implementation must reject.',
      'Press check. Green is right, amber is a miss or a wrong pick.',
    ],
  },
  {
    slug: 'assert-it',
    name: 'Assert It',
    tagline: 'Four scenarios, each with a defect a weak assertion would let through.',
    teaches:
      'Assertion design. Why asserting that the page did not crash proves nothing, and which single assertion fails exactly because of the bug.',
    how: [
      'Press start to see a scenario.',
      'Pick the assertion that catches the defect.',
      'Read why the others pass, then take the next scenario.',
    ],
  },
];
