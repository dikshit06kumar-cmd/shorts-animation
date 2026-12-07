import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {
  useKingMartinMats,
  StudySet,
  BedchamberSet,
  VineyardSet,
  ThroneHallSet,
  CouncilRoomSet,
  type KingMartinMats,
} from '../../engine/kits/king_martin/Sets';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: null,
  bed: null,
};

export const useSetData = () => useKingMartinMats();

type P = {d: KingMartinMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f}) => {
  const s = shotAt(f);
  const sandT = s.name === 'yousee1' ? s.t : 0;
  const candleOut = s.name === 'conseq1' && s.t > 0.72;
  const crownFall = s.name === 'conseq1' && s.t > 0.75;
  const burn = s.name === 'escal1' && s.t > 0.15;
  const year1412 = s.name === 'escal1' && s.t > 0.65;
  const cobweb = s.name === 'escal1' ? Math.min(1, s.t * 1.4) : 0;

  return (
    <>
      <StudySet m={d} sandT={sandT} />
      <BedchamberSet m={d} f={f} candleOut={candleOut} crownFall={crownFall} />
      <VineyardSet m={d} f={f} />
      <ThroneHallSet m={d} year1412={year1412} burn={burn} cobweb={cobweb} />
      <CouncilRoomSet m={d} />
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
