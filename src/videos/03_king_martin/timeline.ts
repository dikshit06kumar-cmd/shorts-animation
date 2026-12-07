// Estimated word timings for "The King Who Died Laughing" (160 words, ~58 s, no voiceover)
export const FPS = 30;
export const OLD_TOTAL = 1740;

type WSpec = [string, number, number];

function buildWords(): {words: WSpec[]; caps: [number, number][]} {
  const sentences: [number, number, string[]][] = [
    [0.15, 2.95, ['In', '1410,', 'a', 'king', 'was', 'killed', 'by', 'a', 'joke.']],
    [3.05, 6.35, ['King', 'Martin', 'of', 'Aragon', 'is', 'huge,', 'sick,', 'and', 'has', 'just', 'finished', 'an', 'entire', 'goose.']],
    [6.45, 10.35, ['His', 'doctors', 'order', 'rest.', 'Nobody', 'is', 'to', 'excite', 'the', 'king.']],
    [10.45, 13.95, ['Then', 'his', 'jester,', 'Borra,', 'strolls', 'in.']],
    [14.05, 15.75, ['The', 'king', 'asks', 'where', "he's", 'been.']],
    [15.85, 24.55, ['"In', 'the', 'vineyard', 'next', 'door.', 'I', 'saw', 'a', 'young', 'deer', 'hanging', 'from', 'a', 'fig', 'tree', 'by', 'its', 'tail.', 'Like', 'someone', 'punished', 'it', 'for', 'stealing', 'figs."']],
    [24.65, 29.35, ['Martin', 'laughs.', 'And', 'laughs.', 'He', 'cannot', 'stop.']],
    [29.45, 31.35, ['That', 'night,', 'the', 'king', 'is', 'dead.']],
    [31.45, 40.55, ['You', 'see,', 'historians', 'suspect', 'the', 'joke', 'had', 'help.', 'Martin', 'was', 'dangerously', 'overweight,', 'likely', 'fighting', 'a', 'serious', 'illness,', 'and', 'a', 'fit', 'of', 'laughter', 'can', 'leave', 'a', 'body', 'that', 'sick', 'unable', 'to', 'breathe.']],
    [40.65, 45.15, ['But', 'the', "joke's", 'real', 'damage', 'came', 'after.', 'His', 'only', 'son', 'had', 'died', 'the', 'year', 'before.', 'Martin', 'left', 'no', 'heir.']],
    [45.25, 50.55, ['So', 'Aragon', 'sat', 'with', 'an', 'empty', 'throne', 'for', 'two', 'years,', 'until', 'nine', 'judges', 'picked', 'a', 'king']],
    [50.65, 52.95, ['from', 'a', 'whole', 'new', 'family.']],
    [53.05, 57.65, ['Five', 'centuries', 'of', 'one', 'dynasty.', 'Ended', 'by', 'a', 'deer', 'in', 'a', 'fig', 'tree.']],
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
      !/[,.?!;:"]$/.test(words[j][0]) &&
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
  hook1: 0.0,
  rule1: 3.0,
  rule2: 6.4,
  break1: 10.4,
  act1: 15.8,
  conseq1: 24.6,
  yousee1: 31.4,
  escal1: 40.6,
  escal2: 48.0,
  escal3: 50.6,
  button1: 53.0,
};

export const SHOT_START: Record<string, number> = Object.fromEntries(
  Object.entries(SHOT_REAL).map(([k, v]) => [k, Math.round(v * FPS)]),
);

export const WORDS_REAL: [string, number, number][] = WORDS;
export const END_REAL = 58.0;
export const VOICE_END = 58.0;
export const WARP: [number, number][] = [[0, 0], [58.0, 58.0]];
export const warp = (t: number) => t;
