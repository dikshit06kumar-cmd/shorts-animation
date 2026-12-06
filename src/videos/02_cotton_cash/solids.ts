type Box = [number, number, number, number, number, number, string];

export const SOLIDS: Box[] = [
  [-1.65, -0.65, 0, 1.3, -2.05, -1.18, 'washer left'],
  [-0.5, 0.5, 0, 1.3, -2.05, -1.18, 'washer hero'],
  [0.65, 1.65, 0, 1.3, -2.05, -1.18, 'washer right'],
  [1.28, 2.42, 0, 0.8, -0.72, 0.02, 'folding table'],
  [-6, 6, 0, 4, -2.35, -2.09, 'back wall'],
  [-4.35, -4.08, 0, 4, -4.5, 5.5, 'left wall'],
  [4.08, 4.35, 0, 4, -4.5, 5.5, 'right wall'],
];

export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => !b[6].endsWith('wall'));

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
