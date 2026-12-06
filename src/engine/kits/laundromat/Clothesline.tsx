import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawTiles} from '../../look/draw';
import {drawDollarBill} from './Laundromat';

export const ClotheslineSet: React.FC<{f: number}> = ({f}) => {
  const mats = useMemo(() => {
    const tFloor = drawTiles('#e4d5b8', '#c9b492');
    tFloor.repeat.set(6, 6);
    return {
      floor: lookToon('#ffffff', tFloor),
      wood: lookToon('#ffffff', drawWood('#a8784c', '#7a5230')),
      cord: lookToon('#3a3630'),
      pin: lookToon('#d8a86a'),
      bill: lookToon('#ffffff', drawDollarBill()),
    };
  }, []);

  const sway = Math.sin(f * 0.09) * 0.08;

  return (
    <group position={[0, 0, 4.0]}>
      {/* Warm sunlit terrace floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow material={mats.floor}>
        <planeGeometry args={[12, 12]} />
      </mesh>
      {/* Wooden clothesline posts */}
      <mesh position={[-2.2, 1.05, 0]} castShadow receiveShadow material={mats.wood}>
        <cylinderGeometry args={[0.06, 0.08, 2.1, 10]} />
      </mesh>
      <mesh position={[2.2, 1.05, 0]} castShadow receiveShadow material={mats.wood}>
        <cylinderGeometry args={[0.06, 0.08, 2.1, 10]} />
      </mesh>
      {/* Taut clothesline cord */}
      <mesh position={[0, 1.85, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.cord}>
        <cylinderGeometry args={[0.012, 0.012, 4.4, 8]} />
      </mesh>
      {/* Clothespin + Crisp $100 Bill swaying in breeze */}
      <group position={[0, 1.85, 0]} rotation={[sway, 0, sway * 0.4]}>
        {/* Wooden clothespin */}
        <mesh position={[0, 0.01, 0]} castShadow material={mats.pin}>
          <boxGeometry args={[0.036, 0.14, 0.042]} />
        </mesh>
        {/* Crisp $100 bill hanging vertically */}
        <mesh position={[0, -0.22, 0]} rotation={[0, 0, Math.PI / 2]} castShadow material={mats.bill}>
          <boxGeometry args={[0.38, 0.19, 0.008]} />
        </mesh>
      </group>
    </group>
  );
};
