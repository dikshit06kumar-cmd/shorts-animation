// Identity timeline aligned to cotton cash.wav (49.706 s)
export const FPS = 30;
export const OLD_TOTAL = 1491;

type WSpec = [string, number, number];

function buildWords(): {words: WSpec[]; caps: [number, number][]} {
  const sentences: [number, number, string[]][] = [
    [0.12, 4.72, ['If', 'you', 'wash', 'a', 'hundred-dollar', 'bill', 'in', 'hot', 'water,', 'it', 'survives', 'because', 'it', "isn't", 'paper.']],
    [4.92, 9.62, ['Every', 'laundromat', 'posts', 'the', 'same', 'warning:', 'empty', 'your', 'pockets', 'before', 'the', 'spin', 'cycle', 'starts.']],
    [9.90, 14.08, ['Milo', 'checks', 'his', 'jeans', 'and', 'shrugs.', '"It\'s', 'just', 'paper.', "What's", 'a', 'wash', 'gonna', 'do?"']],
    [14.16, 17.92, ['He', 'tosses', 'the', 'jeans', 'in,', 'dumps', 'in', 'soap,', 'and', 'slams', 'the', 'heavy', 'door.']],
    [18.06, 27.46, ['Forty', 'minutes', 'later,', 'he', 'pulls', 'out', 'a', 'receipt—', 'and', 'it', 'turns', 'to', 'soggy', 'oatmeal', 'in', 'his', 'fingers.', 'Then', 'he', 'spots', 'a', 'hundred-dollar', 'bill', 'stuck', 'to', 'the', 'glass,', 'completely', 'crisp.']],
    [27.68, 31.34, ['Wait—', 'why', 'did', 'the', 'receipt', 'disintegrate', 'while', 'the', 'cash', 'survived?']],
    [31.56, 44.32, ['You', 'see,', 'receipts', 'are', 'made', 'from', 'wood', 'pulp—', 'short', 'fibers', 'glued', 'together', 'that', 'melt', 'the', 'second', 'they', 'hit', 'water.', 'Real', 'bills', 'are', 'woven', 'from', 'cotton', 'and', 'linen,', 'just', 'like', 'your', 'shirt.', 'When', 'water', 'hits', 'those', 'long', 'fibers,', 'they', 'swell', 'and', 'lock', 'even', 'tighter.']],
    [44.46, 49.45, ['So', 'Milo', 'hangs', 'his', 'fresh', 'bill', 'on', 'a', 'clothespin—', 'the', 'cleanest', 'hundred', 'bucks', "he'll", 'ever', 'spend.']],
  ];

  const words: WSpec[] = [];
  for (const [s0, s1, list] of sentences) {
    const dt = (s1 - s0) / list.length;
    list.forEach((w, i) => {
      words.push([w, Number((s0 + i * dt).toFixed(3)), Number((s0 + (i + 1) * dt - 0.02).toFixed(3))]);
    });
  }

  const caps: [number, number][] = [];
  let i = 0;
  while (i < words.length) {
    let j = i;
    while (
      j + 1 < words.length &&
      j - i < 2 &&
      !/[,.?!;:—"]$/.test(words[j][0]) &&
      words[j + 1][1] - words[j][2] <= 0.25
    ) {
      j++;
    }
    caps.push([i, j]);
    i = j + 1;
  }
  return {words, caps};
}

const BUILT = buildWords();
export const WORDS: [string, number, number][] = BUILT.words;
export const CAPS: [number, number][] = BUILT.caps;

export const SHOT_REAL: Record<string, number> = {
  hook: 0.0,
  warning: 4.8,
  choice: 9.8,
  load: 14.1,
  reveal: 18.0,
  turn: 27.6,
  science: 31.4,
  payoff: 44.4,
};

export const SHOT_START: Record<string, number> = Object.fromEntries(
  Object.entries(SHOT_REAL).map(([k, v]) => [k, Math.round(v * FPS)]),
);

export const WORDS_REAL: [string, number, number][] = WORDS;
export const END_REAL = 49.71;
export const VOICE_END = 49.706;
export const WARP: [number, number][] = [[0, 0], [49.706, 49.706]];
export const warp = (t: number) => t;
