import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [44.4, 'golden'],
];

export const INTERIOR = {
  shots: ['hook', 'warning', 'choice', 'load', 'reveal', 'turn'],
  centre: [0, -0.8] as [number, number],
  pool: [0, 0, -1.1] as [number, number, number],
  lamp: [0, 2.8, -0.8] as [number, number, number],
  lampPt: [0, 2.5, -0.6] as [number, number, number],
  cool: [-2.2, 1.8, 1.2] as [number, number, number],
  warm: [1.4, 2.4, -0.5] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
