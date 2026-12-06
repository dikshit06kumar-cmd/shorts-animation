import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {LaundromatState} from '../../engine/kits/laundromat/Laundromat';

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

export function laundromatState(f: number): LaundromatState {
  const s = shotAt(f);
  const t = s.t;
  switch (s.name) {
    case 'hook':
      return {
        doorAngle: 0, drumSpin: f * 0.22, waterLevel: 0.65,
        billOnGlass: true, billInPocket: false, jeansInDrum: true,
        soapPour: 0, receiptSoggy: 0, showReceipt: false, clockMin: 0,
      };
    case 'warning':
      return {
        doorAngle: 1.15, drumSpin: 0, waterLevel: 0,
        billOnGlass: false, billInPocket: false, jeansInDrum: false,
        soapPour: 0, receiptSoggy: 0, showReceipt: false, clockMin: 0,
      };
    case 'choice':
      return {
        doorAngle: 1.25, drumSpin: 0, waterLevel: 0,
        billOnGlass: false, billInPocket: true, jeansInDrum: false,
        soapPour: 0, receiptSoggy: 0, showReceipt: false, clockMin: 0,
      };
    case 'load': {
      const slam = Math.min(1, Math.max(0, (t - 0.65) / 0.25));
      return {
        doorAngle: 1.25 * (1 - slam),
        drumSpin: slam > 0.9 ? (t - 0.85) * 8 : 0,
        waterLevel: Math.max(0, (t - 0.75) * 2),
        billOnGlass: false, billInPocket: false,
        jeansInDrum: t > 0.25,
        soapPour: t > 0.3 && t < 0.65 ? (t - 0.3) / 0.35 : 0,
        receiptSoggy: 0, showReceipt: false, clockMin: 0,
      };
    }
    case 'reveal': {
      const open = Math.min(1, t / 0.2);
      return {
        doorAngle: 1.2 * open,
        drumSpin: 0,
        waterLevel: 0.1,
        billOnGlass: t > 0.45,
        billInPocket: false,
        jeansInDrum: true,
        soapPour: 0,
        receiptSoggy: Math.min(1, Math.max(0, (t - 0.2) * 3)),
        showReceipt: t > 0.12 && t < 0.58,
        clockMin: 40,
      };
    }
    case 'turn':
      return {
        doorAngle: 1.2, drumSpin: 0, waterLevel: 0.1,
        billOnGlass: true, billInPocket: false, jeansInDrum: true,
        soapPour: 0, receiptSoggy: 1, showReceipt: true, clockMin: 40,
      };
    default:
      return {
        doorAngle: 0, drumSpin: 0, waterLevel: 0,
        billOnGlass: false, billInPocket: false, jeansInDrum: false,
        soapPour: 0, receiptSoggy: 0, showReceipt: false, clockMin: 40,
      };
  }
}

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];

  switch (s.name) {
    case 'hook':
      P.push({who: 'milo', p: [0.92, 0, -0.45], act: 'idle', expr: 'happy', dir: -1});
      break;
    case 'warning':
      P.push({who: 'milo', p: [-0.85, 0, -0.65], ...seq(lf, [[0, 'idle', 'happy'], [45, 'think', 'worried']]), dir: 1});
      break;
    case 'choice':
      P.push({who: 'milo', p: [-0.55, 0, -0.65], ...seq(lf, [[0, 'shrug', 'smug'], [40, 'talk', 'smug']]), gaze: 'cam', dir: 1});
      break;
    case 'load':
      P.push({who: 'milo', p: [-0.45, 0, -0.75], ...seq(lf, [[0, 'push', 'happy'], [60, 'point', 'proud']]), dir: 1});
      break;
    case 'reveal':
      P.push({who: 'milo', p: [-0.55, 0, -0.75], ...seq(lf, [[0, 'pull', 'worried'], [70, 'slump', 'sad'], [140, 'eureka', 'surprised']]), dir: 1});
      break;
    case 'turn':
      P.push({who: 'milo', p: [-0.55, 0, -0.75], act: 'think', expr: 'surprised', gaze: 'cam', dir: 1});
      break;
    case 'science':
      // Macro explainer beat — Milo off-stage
      break;
    case 'payoff':
      P.push({who: 'milo', p: [-0.62, 0, 4.35], ...seq(lf, [[0, 'present', 'happy'], [50, 'proud', 'proud']]), gaze: 'cam', dir: 1});
      break;
  }

  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
