import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  washer_hero: [[0, 0.56, -1.14], [0.46, 0.56, 0.08]],
  warning_sign: [[-0.95, 1.92, -2.05], [0.46, 0.3, 0.04]],
  bill_glass: [[0.02, 0.56, -1.14], 0.22],
  receipt_hand: [[-0.45, 1.05, -0.75], 0.22],
  fiber_left: [[10.85, 1.2, 0], [0.8, 0.8, 0.3]],
  fiber_right: [[13.15, 1.2, 0], [0.8, 0.8, 0.3]],
  fiber_both: [[12.0, 1.2, 0], [1.9, 1.1, 0.3]],
  clothesline_bill: [[0, 1.65, 4.0], 0.35],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Spinning washer porthole with $100 bill inside',
    keys: [
      K(R.hook, 'prop:washer_hero', 'FS', 8, 8, 42, {push: 1.12, ease: 'out'}),
      K(R.hook + 2.2, 'prop:bill_glass', 'MCU', 4, 4, 38, {move: 'pullpush', dur: 1.4, push: 1.08}),
    ],
  },
  {
    name: 'warning',
    why: 'Wall warning sign, then pull back to Milo',
    keys: [
      K(R.warning, 'prop:warning_sign', 'MS', 6, 4, 40, {push: 1.06}),
      K(R.warning + 2.3, 'milo', 'FS', 16, 8, 42, {move: 'arc', dur: 1.2, push: 1.06}),
    ],
  },
  {
    name: 'choice',
    why: 'Milo checks jeans and shrugs',
    keys: [
      K(R.choice, 'milo', 'MS', 14, 6, 40, {push: 1.08}),
      K(R.choice + 2.0, 'milo', 'MCU', 10, 4, 38, {move: 'pullpush', dur: 0.9, push: 1.06}),
    ],
  },
  {
    name: 'load',
    why: 'Milo loads washer and slams door',
    keys: [
      K(R.load, ['milo', 'prop:washer_hero'], 'FS', 22, 10, 44, {push: 1.06}),
      K(R.load + 2.3, 'prop:washer_hero', 'MS', 12, 8, 40, {move: 'arc', dur: 0.9, push: 1.1}),
    ],
  },
  {
    name: 'reveal',
    why: 'Soggy receipt in hand, then whip to crisp $100 bill on glass',
    keys: [
      K(R.reveal, ['milo', 'prop:washer_hero'], 'FS', 18, 9, 44, {push: 1.05}),
      K(R.reveal + 2.4, 'prop:receipt_hand', 'MCU', 12, 6, 38, {move: 'pullpush', dur: 1.0, push: 1.08}),
      K(R.reveal + 5.6, 'prop:bill_glass', 'MCU', 8, 5, 38, {move: 'pan', dur: 0.9, push: 1.1}),
    ],
  },
  {
    name: 'turn',
    why: 'Milo puzzled beside crisp bill',
    keys: [
      K(R.turn, 'milo', 'MCU', 14, 5, 39, {push: 1.1}),
    ],
  },
  {
    name: 'science',
    why: 'Wood pulp vs cotton-linen fiber macro comparison',
    keys: [
      K(R.science, 'prop:fiber_left', 'MS', 0, 2, 42, {push: 1.06}),
      K(R.science + 5.2, 'prop:fiber_right', 'MS', 0, 2, 42, {move: 'pan', dur: 1.4, push: 1.08}),
      K(R.science + 9.5, 'prop:fiber_both', 'FS', 0, 2, 46, {move: 'pullpush', dur: 1.2, push: 1.04}),
    ],
  },
  {
    name: 'payoff',
    why: 'Crisp $100 bill on clothespin, pull back to Milo',
    keys: [
      K(R.payoff, 'prop:clothesline_bill', 'MCU', 6, 4, 40, {push: 1.06}),
      K(R.payoff + 2.2, ['milo', 'prop:clothesline_bill'], 'FS', 12, 6, 44, {move: 'pullpush', dur: 1.2, push: 1.05}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
