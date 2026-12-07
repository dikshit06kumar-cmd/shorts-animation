import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawTiles, drawWood} from '../../look/draw';
import type {V3} from '../../core/clock';

const mkTex = (w: number, h: number, fn: (g: CanvasRenderingContext2D) => void) => {
  if (typeof document === 'undefined') return null as any;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  fn(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

function drawSeal1410() {
  return mkTex(256, 256, (g) => {
    g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, 256, 256);
    g.beginPath(); g.arc(128, 128, 88, 0, Math.PI * 2);
    g.fillStyle = '#b83227'; g.fill(); g.lineWidth = 8; g.strokeStyle = '#231a17'; g.stroke();
    g.beginPath(); g.arc(128, 128, 68, 0, Math.PI * 2);
    g.lineWidth = 4; g.strokeStyle = '#6e1912'; g.stroke();
    g.fillStyle = '#f8e6c8'; g.font = 'bold 48px serif'; g.textAlign = 'center';
    g.fillText('1410', 128, 145);
  });
}

function drawNoJokesSign() {
  return mkTex(512, 256, (g) => {
    g.fillStyle = '#b98956'; g.fillRect(0, 0, 512, 256);
    g.strokeStyle = '#231a17'; g.lineWidth = 14; g.strokeRect(8, 8, 496, 240);
    g.fillStyle = '#231a17'; g.font = 'bold 42px serif'; g.textAlign = 'center';
    g.fillText('NO JOKES', 256, 108);
    g.fillText('NO VISITORS', 256, 178);
  });
}

function drawHeavyScale() {
  return mkTex(256, 256, (g) => {
    g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#231a17'; g.lineWidth = 10; g.strokeRect(8, 8, 240, 240);
    g.fillStyle = '#d32f2f'; g.font = 'bold 46px sans-serif'; g.textAlign = 'center';
    g.fillText('HEAVY', 128, 140);
    g.beginPath(); g.arc(128, 70, 22, 0, Math.PI * 2); g.fillStyle = '#231a17'; g.fill();
  });
}

function drawCalendar(year: string) {
  return mkTex(256, 320, (g) => {
    g.fillStyle = '#f5ecd8'; g.fillRect(0, 0, 256, 320);
    g.strokeStyle = '#231a17'; g.lineWidth = 12; g.strokeRect(6, 6, 244, 308);
    g.fillStyle = '#9e2a2b'; g.fillRect(12, 12, 232, 76);
    g.fillStyle = '#f5ecd8'; g.font = 'bold 28px serif'; g.textAlign = 'center';
    g.fillText('ARAGON', 128, 60);
    g.fillStyle = '#231a17'; g.font = 'bold 74px serif';
    g.fillText(year, 128, 218);
  });
}

function drawTapestry() {
  return mkTex(512, 512, (g) => {
    g.fillStyle = '#7d2027'; g.fillRect(0, 0, 512, 512);
    g.strokeStyle = '#d8a84a'; g.lineWidth = 16; g.strokeRect(14, 14, 484, 484);
    g.strokeStyle = '#d8a84a'; g.lineWidth = 8;
    // Tree trunk & branches
    g.beginPath(); g.moveTo(256, 440); g.lineTo(256, 150);
    g.moveTo(256, 280); g.lineTo(140, 190);
    g.moveTo(256, 280); g.lineTo(372, 190);
    g.moveTo(256, 200); g.lineTo(190, 110);
    g.moveTo(256, 200); g.lineTo(322, 110);
    g.stroke();
    for (const [x, y] of [[256, 95], [140, 175], [372, 175], [190, 95], [322, 95]] as [number, number][]) {
      g.beginPath(); g.arc(x, y, 26, 0, Math.PI * 2); g.fillStyle = '#e8b93c'; g.fill();
      g.lineWidth = 4; g.strokeStyle = '#231a17'; g.stroke();
    }
  });
}

export function useKingMartinMats() {
  return useMemo(() => {
    const tFloor = drawTiles('#c8bca6', '#9a8e78'); tFloor.repeat.set(8, 8);
    const tStone = drawTiles('#8c867c', '#6e685e'); tStone.repeat.set(6, 4);
    const tWood = drawWood('#8a5d38', '#5c3b20');
    const m = (c: string, map?: THREE.Texture) => lookToon(c, map);
    return {
      floor: m('#ffffff', tFloor),
      stone: m('#ffffff', tStone),
      wood: m('#ffffff', tWood),
      parchment: m('#f2e4c8'),
      purple: m('#7d4fc9'),
      crimson: m('#9e2a2b'),
      gold: m('#e8b93c'),
      silver: m('#b8c0c8'),
      ink: m('#231a17'),
      foliage: m('#4a7c44'),
      earth: m('#9a7b56'),
      deer: m('#c8843c'),
      sand: m('#e8c878'),
      goose: m('#c98848'),
      burn: m('#2a221e'),
      seal1410: m('#ffffff', drawSeal1410()),
      noJokes: m('#ffffff', drawNoJokesSign()),
      heavy: m('#ffffff', drawHeavyScale()),
      cal1411: m('#ffffff', drawCalendar('1411')),
      cal1412: m('#ffffff', drawCalendar('1412')),
      tapestry: m('#ffffff', drawTapestry()),
    };
  }, []);
}

export type KingMartinMats = ReturnType<typeof useKingMartinMats>;

export const StudySet: React.FC<{m: KingMartinMats; sandT: number}> = ({m, sandT}) => (
  <group position={[0, 0, 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.floor}><planeGeometry args={[12, 12]} /></mesh>
    <mesh position={[0, 2, -2.4]} receiveShadow material={m.stone}><boxGeometry args={[12, 4, 0.2]} /></mesh>
    <mesh position={[-4.2, 2, 0]} receiveShadow material={m.stone}><boxGeometry args={[0.2, 4, 10]} /></mesh>
    {/* Oak desk */}
    <mesh position={[0, 0.78, -1.2]} castShadow receiveShadow material={m.wood}><boxGeometry args={[1.8, 0.08, 0.9]} /></mesh>
    {[[-0.78, -1.55], [0.78, -1.55], [-0.78, -0.85], [0.78, -0.85]].map(([lx, lz], i) => (
      <mesh key={i} position={[lx, 0.39, lz]} castShadow material={m.wood}><boxGeometry args={[0.08, 0.78, 0.08]} /></mesh>
    ))}
    {/* 1410 wax seal parchment */}
    <mesh position={[0, 0.83, -1.1]} rotation={[-Math.PI / 2, 0, 0]} material={m.seal1410}><planeGeometry args={[0.42, 0.42]} /></mesh>
    {/* Hourglass */}
    <group position={[0.55, 0.98, -1.15]}>
      <mesh position={[0, 0.14, 0]} material={m.gold}><cylinderGeometry args={[0.09, 0.09, 0.03, 12]} /></mesh>
      <mesh position={[0, -0.14, 0]} material={m.gold}><cylinderGeometry args={[0.09, 0.09, 0.03, 12]} /></mesh>
      <mesh position={[0, 0.06, 0]} scale={[1, Math.max(0.1, 1 - sandT), 1]} material={m.sand}><coneGeometry args={[0.07, 0.12, 10]} /></mesh>
      <mesh position={[0, -0.07, 0]} scale={[1, 0.2 + sandT * 0.8, 1]} material={m.sand}><coneGeometry args={[0.07, 0.12, 10]} /></mesh>
    </group>
    {/* HEAVY scale prop */}
    <mesh position={[-0.55, 1.0, -1.15]} castShadow material={m.heavy}><boxGeometry args={[0.32, 0.32, 0.08]} /></mesh>
  </group>
);

export const BedchamberSet: React.FC<{m: KingMartinMats; f: number; candleOut?: boolean; crownFall?: boolean}> = ({m, f, candleOut = false, crownFall = false}) => {
  const flicker = candleOut ? 0 : 8 + Math.sin(f * 0.7) * 0.65;
  return (
    <group position={[20, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.floor}><planeGeometry args={[12, 12]} /></mesh>
      <mesh position={[0, 2, -2.5]} receiveShadow material={m.stone}><boxGeometry args={[12, 4, 0.2]} /></mesh>
      {/* Royal Canopy Bed */}
      <group position={[0, 0, -1.65]}>
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow material={m.crimson}><boxGeometry args={[1.9, 0.5, 1.3]} /></mesh>
        <mesh position={[0, 0.2, 0]} castShadow material={m.wood}><boxGeometry args={[2.0, 0.28, 1.4]} /></mesh>
        {/* Pillow & lopsided crown */}
        <mesh position={[-0.62, 0.76, 0]} castShadow material={m.parchment}><boxGeometry args={[0.45, 0.14, 0.7]} /></mesh>
        <mesh position={[-0.62, crownFall ? 0.84 : 0.92, 0]} rotation={[0, 0, crownFall ? 0.55 : 0.14]} castShadow material={m.gold}>
          <cylinderGeometry args={[0.14, 0.11, 0.14, 8]} />
        </mesh>
      </group>
      {/* Bedside table + candle + goose tray */}
      <group position={[1.35, 0, -1.4]}>
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow material={m.wood}><boxGeometry args={[0.7, 0.9, 0.6]} /></mesh>
        <mesh position={[0, 0.92, 0]} material={m.silver}><cylinderGeometry args={[0.24, 0.22, 0.03, 16]} /></mesh>
        <mesh position={[0, 1.0, 0]} castShadow material={m.goose}><sphereGeometry args={[0.14, 10, 8]} /></mesh>
        {/* Candle */}
        <mesh position={[-0.22, 1.0, 0.15]} material={m.parchment}><cylinderGeometry args={[0.03, 0.03, 0.2, 8]} /></mesh>
        {!candleOut && <pointLight position={[-0.22, 1.22, 0.15]} intensity={flicker} distance={4.5} color="#ffb35c" />}
      </group>
      {/* Corridor door + NO JOKES NO VISITORS sign */}
      <group position={[-2.1, 0, -1.3]}>
        <mesh position={[0, 1.15, 0]} castShadow material={m.wood}><boxGeometry args={[0.95, 2.3, 0.12]} /></mesh>
        <mesh position={[0, 1.45, 0.08]} material={m.noJokes}><boxGeometry args={[0.62, 0.31, 0.02]} /></mesh>
      </group>
    </group>
  );
};

export const VineyardSet: React.FC<{m: KingMartinMats; f: number}> = ({m, f}) => {
  const sway = Math.sin(f * 0.06) * 0.12;
  return (
    <group position={[40, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.earth}><planeGeometry args={[14, 14]} /></mesh>
      {/* Vineyard stone wall */}
      <mesh position={[0, 0.6, -2.5]} castShadow receiveShadow material={m.stone}><boxGeometry args={[12, 1.2, 0.3]} /></mesh>
      {/* Fig Tree */}
      <group position={[0.45, 0, -1.45]}>
        <mesh position={[0, 1.15, 0]} castShadow material={m.wood}><cylinderGeometry args={[0.12, 0.18, 2.3, 10]} /></mesh>
        <mesh position={[-0.45, 2.05, 0]} rotation={[0, 0, 1.25]} castShadow material={m.wood}><cylinderGeometry args={[0.05, 0.08, 1.2, 8]} /></mesh>
        <mesh position={[0, 2.45, 0]} castShadow material={m.foliage}><sphereGeometry args={[0.95, 12, 10]} /></mesh>
        <mesh position={[-0.75, 2.25, 0.1]} castShadow material={m.foliage}><sphereGeometry args={[0.6, 10, 8]} /></mesh>
        {/* Hanging Deer Prop Rig (pendulum sway from fig branch) */}
        <group position={[-0.75, 2.05, 0.1]} rotation={[0, 0, sway]}>
          <mesh position={[0, -0.25, 0]} material={m.parchment}><cylinderGeometry args={[0.015, 0.015, 0.5, 6]} /></mesh>
          {/* Upside-down deer body + head + legs */}
          <group position={[0, -0.68, 0]}>
            <mesh castShadow material={m.deer}><capsuleGeometry args={[0.14, 0.34, 6, 10]} /></mesh>
            <mesh position={[0.06, -0.32, 0.04]} castShadow material={m.deer}><sphereGeometry args={[0.11, 10, 8]} /></mesh>
            {/* Deadpan dot eyes */}
            <mesh position={[0.02, -0.34, 0.13]} material={m.ink}><sphereGeometry args={[0.018, 6, 6]} /></mesh>
            <mesh position={[0.1, -0.34, 0.13]} material={m.ink}><sphereGeometry args={[0.018, 6, 6]} /></mesh>
          </group>
        </group>
      </group>
    </group>
  );
};

export const ThroneHallSet: React.FC<{m: KingMartinMats; year1412?: boolean; burn?: boolean; cobweb?: number}> = ({m, year1412 = false, burn = false, cobweb = 0}) => (
  <group position={[60, 0, 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.floor}><planeGeometry args={[14, 14]} /></mesh>
    <mesh position={[0, 2.2, -2.5]} receiveShadow material={m.stone}><boxGeometry args={[14, 4.4, 0.2]} /></mesh>
    {/* Family Tree Tapestry */}
    <mesh position={[-1.4, 1.85, -2.36]} material={burn ? m.burn : m.tapestry}><boxGeometry args={[1.1, 1.1, 0.04]} /></mesh>
    {/* Calendar 1411 -> 1412 */}
    <mesh position={[1.4, 1.85, -2.36]} material={year1412 ? m.cal1412 : m.cal1411}><boxGeometry args={[0.55, 0.68, 0.04]} /></mesh>
    {/* Empty Royal Throne */}
    <group position={[0, 0, -1.65]}>
      <mesh position={[0, 0.35, 0]} castShadow receiveShadow material={m.gold}><boxGeometry args={[0.85, 0.7, 0.7]} /></mesh>
      <mesh position={[0, 1.1, -0.28]} castShadow material={m.crimson}><boxGeometry args={[0.82, 1.2, 0.14]} /></mesh>
      {cobweb > 0.1 && (
        <mesh position={[0.28, 0.85, 0.15]} scale={cobweb} material={m.parchment}><octahedronGeometry args={[0.18, 0]} /></mesh>
      )}
    </group>
  </group>
);

export const CouncilRoomSet: React.FC<{m: KingMartinMats}> = ({m}) => (
  <group position={[80, 0, 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.floor}><planeGeometry args={[14, 14]} /></mesh>
    <mesh position={[0, 2.2, -2.8]} receiveShadow material={m.stone}><boxGeometry args={[14, 4.4, 0.2]} /></mesh>
    {/* Council curved bench */}
    <mesh position={[0, 0.38, -1.4]} castShadow receiveShadow material={m.wood}><boxGeometry args={[4.4, 0.76, 0.55]} /></mesh>
    <mesh position={[0, 0.38, -0.3]} castShadow receiveShadow material={m.wood}><boxGeometry args={[3.8, 0.76, 0.55]} /></mesh>
  </group>
);
