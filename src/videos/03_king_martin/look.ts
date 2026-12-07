import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [15.8, 'golden'],
  [24.6, 'day'],
  [53.0, 'golden'],
];

export const INTERIOR = {
  shots: ['hook1', 'rule1', 'rule2', 'break1', 'conseq1', 'yousee1', 'escal1', 'escal2', 'escal3'],
  centre: [20, -0.8] as [number, number],
  pool: [20, 0, -1.2] as [number, number, number],
  lamp: [20, 2.8, -0.8] as [number, number, number],
  lampPt: [20, 2.4, -0.6] as [number, number, number],
  cool: [18, 1.8, 1.2] as [number, number, number],
  warm: [21.5, 2.4, -0.5] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
