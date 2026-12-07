import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  seal_1410: [[0, 0.85, -1.1], 0.25],
  crown_pillow: [[19.38, 0.9, -1.65], 0.28],
  goose_tray: [[21.35, 1.0, -1.4], 0.28],
  no_jokes_sign: [[17.9, 1.45, -1.2], [0.35, 0.2, 0.05]],
  hanging_deer: [[39.7, 1.35, -1.35], [0.45, 0.55, 0.25]],
  heavy_scale: [[-0.55, 1.0, -1.15], 0.25],
  hourglass: [[0.55, 0.98, -1.15], 0.24],
  empty_throne: [[60.0, 0.85, -1.22], [0.55, 0.65, 0.08]],
  tapestry: [[58.6, 1.85, -2.35], [0.6, 0.6, 0.08]],
  calendar: [[61.4, 1.85, -2.35], [0.35, 0.4, 0.08]],
};

export const TAKES: Take[] = [
  {
    name: 'hook1',
    why: '1410 wax seal then whip to crown on pillow',
    keys: [
      K(R.hook1, 'prop:seal_1410', 'MS', 0, 22, 42, {push: 1.08}),
      K(R.hook1 + 1.6, 'prop:crown_pillow', 'MCU', 8, 12, 40, {move: 'pan', dur: 0.7, push: 1.08}),
    ],
  },
  {
    name: 'rule1',
    why: 'Wide Martin + goose tray',
    keys: [
      K(R.rule1, 'martin', 'FS', 12, 6, 44, {push: 1.06}),
      K(R.rule1 + 1.8, 'prop:goose_tray', 'MCU', 8, 12, 40, {move: 'arc', dur: 0.8, push: 1.08}),
    ],
  },
  {
    name: 'rule2',
    why: 'Physician scolding Martin, then NO JOKES door sign',
    keys: [
      K(R.rule2, ['martin', 'physician'], 'FS', 10, 6, 44, {push: 1.05}),
      K(R.rule2 + 2.0, 'prop:no_jokes_sign', 'MS', 6, 4, 40, {move: 'pan', dur: 0.9, push: 1.08}),
    ],
  },
  {
    name: 'break1',
    why: 'Borra strolls in and talks to Martin',
    keys: [
      K(R.break1, ['martin', 'borra'], 'FS', 12, 6, 44, {push: 1.06}),
      K(R.break1 + 2.8, 'borra', 'MCU', -8, 4, 39, {move: 'pullpush', dur: 0.9, push: 1.06}),
    ],
  },
  {
    name: 'act1',
    why: 'Vineyard: Borra points to hanging deer in fig tree',
    keys: [
      K(R.act1, ['borra', 'prop:hanging_deer'], 'FS', 10, 6, 44, {push: 1.05}),
      K(R.act1 + 3.0, 'prop:hanging_deer', 'MS', 8, 4, 40, {move: 'pullpush', dur: 1.0, push: 1.1}),
    ],
  },
  {
    name: 'conseq1',
    why: 'Martin laughs uncontrollably, then candle out',
    keys: [
      K(R.conseq1, 'martin', 'MCU', 10, 5, 40, {push: 1.12}),
      K(R.conseq1 + 4.8, 'prop:crown_pillow', 'MS', 8, 10, 42, {move: 'pullpush', dur: 0.9, push: 1.06}),
    ],
  },
  {
    name: 'yousee1',
    why: 'Study: Physician + HEAVY scale + draining hourglass',
    keys: [
      K(R.yousee1, 'physician', 'MS', 10, 5, 40, {push: 1.06}),
      K(R.yousee1 + 2.5, 'prop:heavy_scale', 'MCU', 6, 12, 40, {move: 'pan', dur: 0.8, push: 1.08}),
      K(R.yousee1 + 5.0, 'prop:hourglass', 'MCU', 4, 12, 40, {move: 'pan', dur: 0.9, push: 1.1}),
    ],
  },
  {
    name: 'escal1',
    why: 'Throne hall: burning tapestry, empty throne, 1411->1412 calendar',
    keys: [
      K(R.escal1, 'prop:tapestry', 'MS', 4, 4, 42, {push: 1.06}),
      K(R.escal1 + 2.4, 'prop:empty_throne', 'FS', 8, 6, 44, {move: 'pan', dur: 0.9, push: 1.06}),
      K(R.escal1 + 5.0, 'prop:calendar', 'MCU', 4, 4, 40, {move: 'pan', dur: 0.8, push: 1.08}),
    ],
  },
  {
    name: 'escal2',
    why: 'Nine judges in Council Room',
    keys: [
      K(R.escal2, ['judgeGrey', 'judgeBrown'], 'WS', 0, 16, 46, {push: 1.06}),
    ],
  },
  {
    name: 'escal3',
    why: 'Ferdinand with shiny new crown',
    keys: [
      K(R.escal3, 'ferdinand', 'MCU', 8, 5, 40, {push: 1.1}),
    ],
  },
  {
    name: 'button1',
    why: 'Final callback: hanging deer in fig tree',
    keys: [
      K(R.button1, 'prop:hanging_deer', 'FS', 8, 5, 44, {push: 1.08}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
