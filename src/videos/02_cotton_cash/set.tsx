import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {useLaundromatMats, LaundromatSet, type LaundromatMats} from '../../engine/kits/laundromat/Laundromat';
import {FiberMacroSet} from '../../engine/kits/laundromat/FiberMacro';
import {ClotheslineSet} from '../../engine/kits/laundromat/Clothesline';
import {laundromatState, type Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '02_cotton_cash/voice.wav',
  bed: null,
};

export const useSetData = () => useLaundromatMats();

type P = {d: LaundromatMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f}) => {
  const s = shotAt(f);
  if (s.name === 'science') return <FiberMacroSet t={s.t} />;
  if (s.name === 'payoff') return <ClotheslineSet f={f} />;
  return <LaundromatSet m={d} st={laundromatState(f)} />;
};

export const SetAfter: React.FC<P> = () => null;
