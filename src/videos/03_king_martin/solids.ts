type Box = [number, number, number, number, number, number, string];

export const SOLIDS: Box[] = [
  // Study (x=0)
  [-0.95, 0.95, 0, 0.85, -1.65, -0.75, 'study desk'],
  // Bedchamber (x=20)
  [19.0, 21.0, 0, 0.9, -2.35, -0.95, 'royal bed'],
  [21.0, 21.75, 0, 0.95, -1.75, -1.08, 'bedside table'],
  // ThroneHall (x=60)
  [59.55, 60.45, 0, 1.7, -2.05, -1.25, 'royal throne'],
];

export const LOGIC_SOLIDS: Box[] = SOLIDS;

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
