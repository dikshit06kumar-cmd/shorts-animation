import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];

  switch (s.name) {
    case 'hook1':
      // Study seal + Bedchamber crown
      break;
    case 'rule1':
      P.push({who: 'martin', p: [19.4, 0, -0.45], act: 'idle', expr: 'tired', gaze: 'cam', dir: 1});
      break;
    case 'rule2':
      P.push({who: 'martin', p: [19.4, 0, -0.45], act: 'slump', expr: 'worried', dir: 1});
      P.push({who: 'physician', p: [20.75, 0, -0.45], ...seq(lf, [[0, 'point', 'angry'], [55, 'talk', 'angry']]), gaze: [19.4, 1.0, -0.45], dir: -1});
      break;
    case 'break1':
      P.push({who: 'martin', p: [19.4, 0, -0.45], act: 'talk', expr: 'neutral', gaze: [20.7, 1.0, -0.45], dir: 1});
      P.push({who: 'borra', p: [20.7, 0, -0.45], ...seq(lf, [[0, 'wave', 'smug'], [60, 'talk', 'happy']]), gaze: [19.4, 1.0, -0.45], dir: -1});
      break;
    case 'act1':
      P.push({who: 'borra', p: [39.15, 0, -0.45], ...seq(lf, [[0, 'point', 'smug'], [90, 'talk', 'happy']]), gaze: [40.0, 1.3, -1.35], dir: 1});
      break;
    case 'conseq1':
      P.push({who: 'martin', p: [18.75, 0, -0.45], ...seq(lf, [[0, 'cheer', 'grin'], [85, 'bounce', 'happy'], [140, 'slump', 'closed']]), gaze: 'cam', dir: 1});
      P.push({who: 'borra', p: [20.75, 0, -0.45], act: 'think', expr: 'worried', gaze: [18.75, 1.0, -0.45], dir: -1});
      break;
    case 'yousee1':
      P.push({who: 'physician', p: [-0.85, 0, -0.25], ...seq(lf, [[0, 'present', 'neutral'], [95, 'point', 'worried']]), gaze: 'cam', dir: 1});
      break;
    case 'escal1':
      // Empty throne + burning tapestry + 1411->1412 calendar
      break;
    case 'escal2':
      for (let i = 0; i < 9; i++) {
        const back = i < 5;
        const idx = back ? i : i - 5;
        const x = back ? 77.8 + idx * 1.1 : 78.35 + idx * 1.1;
        const z = back ? -0.9 : 0.15;
        P.push({who: i % 2 === 0 ? 'judgeGrey' : 'judgeBrown', p: [x, 0, z], act: 'idle', expr: 'neutral', gaze: 'cam', dir: 1});
      }
      break;
    case 'escal3':
      P.push({who: 'ferdinand', p: [60.0, 0, -0.45], act: 'proud', expr: 'grin', gaze: 'cam', dir: 1});
      break;
    case 'button1':
      // Vineyard hanging deer callback
      break;
  }

  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
