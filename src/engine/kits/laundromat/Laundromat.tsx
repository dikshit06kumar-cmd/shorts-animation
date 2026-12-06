import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, X} from '../../look/look';
import {drawTiles, drawWood, drawDial} from '../../look/draw';
import type {V3} from '../../core/clock';

const mkTex = (w: number, h: number, fn: (g: CanvasRenderingContext2D) => void) => {
  if (typeof document === 'undefined') return null as any;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  fn(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

export function drawWarningSign() {
  return mkTex(512, 320, (g) => {
    g.fillStyle = '#f5d442'; g.fillRect(0, 0, 512, 320);
    g.strokeStyle = '#2b2920'; g.lineWidth = 14; g.strokeRect(10, 10, 492, 300);
    g.fillStyle = '#d04628'; g.fillRect(24, 24, 464, 72);
    g.fillStyle = '#fdf9f6'; g.font = 'bold 46px "Archivo Black", sans-serif'; g.textAlign = 'center';
    g.fillText('WARNING', 256, 76);
    g.fillStyle = '#2b2920'; g.font = 'bold 34px sans-serif';
    g.fillText('EMPTY YOUR POCKETS', 256, 155);
    g.fillText('BEFORE SPIN CYCLE', 256, 205);
    g.font = 'bold 24px sans-serif'; g.fillStyle = '#5a4a3a';
    g.fillText('NOT RESPONSIBLE FOR PAPER', 256, 265);
  });
}

export function drawDollarBill() {
  return mkTex(512, 256, (g) => {
    g.fillStyle = '#c2d8b9'; g.fillRect(0, 0, 512, 256);
    g.strokeStyle = '#2b2920'; g.lineWidth = 8; g.strokeRect(4, 4, 504, 248);
    g.strokeStyle = '#386344'; g.lineWidth = 6; g.strokeRect(18, 18, 476, 220);
    g.fillStyle = '#386344'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center';
    for (const [x, y] of [[58, 62], [454, 62], [58, 218], [454, 218]] as [number, number][]) g.fillText('100', x, y);
    g.beginPath(); g.ellipse(256, 128, 54, 72, 0, 0, Math.PI * 2);
    g.fillStyle = '#dfead9'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#386344'; g.stroke();
    // stylized Franklin silhouette
    g.fillStyle = '#386344';
    g.beginPath(); g.arc(256, 112, 24, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(256, 162, 34, 24, 0, Math.PI, Math.PI * 2); g.fill();
    g.font = 'bold 20px sans-serif'; g.fillText('ONE HUNDRED', 256, 42);
    g.fillText('COTTON & LINEN', 256, 228);
  });
}

export function drawReceiptTex(soggy: boolean) {
  return mkTex(256, 384, (g) => {
    g.fillStyle = soggy ? '#d5c7a9' : '#faf7ef'; g.fillRect(0, 0, 256, 384);
    g.strokeStyle = '#2b2920'; g.lineWidth = 8; g.strokeRect(4, 4, 248, 376);
    g.fillStyle = soggy ? '#9a8c70' : '#4a4a52';
    g.font = 'bold 24px monospace'; g.textAlign = 'center';
    g.fillText(soggy ? '~~ ~~~ ~~' : 'MART RECEIPT', 128, 52);
    for (let y = 90; y < 310; y += 34) {
      g.fillRect(32, y, soggy ? 80 + (y % 40) : 192, soggy ? 12 : 6);
    }
    if (!soggy) { g.font = 'bold 28px monospace'; g.fillText('$42.18', 128, 348); }
  });
}

export function drawDetergentTex() {
  return mkTex(256, 320, (g) => {
    g.fillStyle = '#e0662e'; g.fillRect(0, 0, 256, 320);
    g.strokeStyle = '#2b2920'; g.lineWidth = 10; g.strokeRect(5, 5, 246, 310);
    g.fillStyle = '#f5d442';
    g.beginPath(); g.arc(128, 150, 74, 0, Math.PI * 2); g.fill();
    g.lineWidth = 6; g.strokeStyle = '#2b2920'; g.stroke();
    g.fillStyle = '#2b2920'; g.font = 'bold 48px sans-serif'; g.textAlign = 'center';
    g.fillText('SUDS', 128, 166);
    g.fillStyle = '#fdf9f6'; g.font = 'bold 22px sans-serif';
    g.fillText('LAUNDRY SOAP', 128, 268);
  });
}

export type LaundromatState = {
  doorAngle: number;      // 0 = closed, ~1.4 = swung open
  drumSpin: number;       // radians
  waterLevel: number;     // 0..1
  billOnGlass: boolean;   // crisp $100 bill stuck to hero washer glass
  billInPocket: boolean;  // $100 bill on Milo/jeans before load
  jeansInDrum: boolean;   // jeans inside hero washer
  soapPour: number;       // 0..1 soap stream
  receiptSoggy: number;   // 0 = crisp, 1 = soggy mush
  showReceipt: boolean;
  clockMin: number;       // minutes hand for 40-min timelapse
};

export function useLaundromatMats() {
  return useMemo(() => {
    const tFloor = drawTiles('#e9e2d0', '#4d8a8e');
    tFloor.repeat.set(8, 8);
    const tWood = drawWood('#b88758', '#8a5d38');
    const tWarn = drawWarningSign();
    const tBill = drawDollarBill();
    const tRecCrisp = drawReceiptTex(false);
    const tRecSoggy = drawReceiptTex(true);
    const tSoap = drawDetergentTex();
    const tDial = drawDial();
    const m = (c: string, map?: THREE.Texture) => lookToon(c, map);
    return {
      floor: m('#ffffff', tFloor),
      wall: m('#d6e6de'),
      dado: m('#9ec2b8'),
      trim: m('#4c6b66'),
      washer: m('#f4efe4'),
      washerTop: m('#d6d0c4'),
      chrome: m('#8c96a0'),
      dark: m('#2b2920'),
      drum: m('#54606b'),
      glass: new THREE.MeshBasicMaterial({color: '#a8d8e6', transparent: true, opacity: 0.35, depthWrite: false}),
      water: new THREE.MeshBasicMaterial({color: '#7cc4d8', transparent: true, opacity: 0.6, depthWrite: false}),
      foam: m('#fbf9f4'),
      wood: m('#ffffff', tWood),
      jeans: m('#2e4c73'),
      basket: m('#d9a44a'),
      warn: m('#ffffff', tWarn),
      bill: m('#ffffff', tBill),
      recCrisp: m('#ffffff', tRecCrisp),
      recSoggy: m('#ffffff', tRecSoggy),
      soap: m('#ffffff', tSoap),
      dial: m('#ffffff', tDial),
      white: m('#faf7ef'),
    };
  }, []);
}

export type LaundromatMats = ReturnType<typeof useLaundromatMats>;

const Washer: React.FC<{
  m: LaundromatMats;
  p: V3;
  doorAngle?: number;
  spin?: number;
  water?: number;
  jeansInDrum?: boolean;
  billOnGlass?: boolean;
}> = ({m, p, doorAngle = 0, spin = 0, water = 0, jeansInDrum = false, billOnGlass = false}) => {
  return (
    <group position={p}>
      {/* Main body */}
      <mesh position={[0, 0.56, 0]} castShadow receiveShadow material={m.washer}>
        <boxGeometry args={[0.92, 1.12, 0.84]} />
      </mesh>
      {/* Top control panel */}
      <mesh position={[0, 1.21, -0.24]} castShadow receiveShadow material={m.washerTop}>
        <boxGeometry args={[0.92, 0.18, 0.36]} />
      </mesh>
      <mesh position={[-0.24, 1.22, -0.05]} material={m.dial}>
        <cylinderGeometry args={[0.055, 0.055, 0.04, 16]} />
      </mesh>
      <mesh position={[0.16, 1.22, -0.05]} material={m.dark}>
        <boxGeometry args={[0.24, 0.06, 0.03]} />
      </mesh>
      {/* Recessed drum cavity */}
      <mesh position={[0, 0.54, 0.34]} rotation={[Math.PI / 2, 0, 0]} material={m.dark}>
        <cylinderGeometry args={[0.31, 0.31, 0.16, 24]} />
      </mesh>
      {/* Spinning drum + contents */}
      <group position={[0, 0.54, 0.36]} rotation={[0, 0, spin]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={m.drum}>
          <cylinderGeometry args={[0.27, 0.27, 0.12, 20]} />
        </mesh>
        {jeansInDrum && (
          <group>
            <mesh position={[0.08, -0.06, 0.04]} rotation={[0.2, 0.3, 0.6]} material={m.jeans} castShadow>
              <boxGeometry args={[0.24, 0.16, 0.12]} />
            </mesh>
            <mesh position={[-0.08, 0.08, 0.03]} rotation={[-0.2, 0.1, -0.4]} material={m.jeans} castShadow>
              <boxGeometry args={[0.18, 0.14, 0.1]} />
            </mesh>
          </group>
        )}
      </group>
      {/* Water & foam inside drum */}
      {water > 0.02 && (
        <group position={[0, 0.54, 0.4]}>
          <mesh position={[0, -0.14 + water * 0.08, 0]} material={m.water}>
            <boxGeometry args={[0.46, 0.24 * water, 0.06]} />
          </mesh>
          <mesh position={[-0.1, -0.04 + Math.sin(spin * 2) * 0.03, 0.02]} material={m.foam}>
            <sphereGeometry args={[0.075, 10, 8]} />
          </mesh>
          <mesh position={[0.12, -0.02 + Math.cos(spin * 2) * 0.03, 0.02]} material={m.foam}>
            <sphereGeometry args={[0.065, 10, 8]} />
          </mesh>
        </group>
      )}
      {/* Hinged door group (hinge at x = -0.34) */}
      <group position={[-0.34, 0.54, 0.44]} rotation={[0, -doorAngle, 0]}>
        <group position={[0.34, 0, 0]}>
          {/* Outer chrome ring */}
          <mesh material={m.chrome} castShadow>
            <torusGeometry args={[0.31, 0.045, 12, 28]} />
          </mesh>
          {/* Door handle */}
          <mesh position={[0.31, 0, 0.03]} material={m.dark}>
            <boxGeometry args={[0.05, 0.14, 0.05]} />
          </mesh>
          {/* Glass */}
          <mesh position={[0, 0, 0.01]} material={m.glass}>
            <circleGeometry args={[0.28, 24]} />
          </mesh>
          {/* Crisp $100 bill stuck to the glass */}
          {billOnGlass && (
            <mesh position={[0.02, 0.02, 0.03]} rotation={[0, 0, -0.18]} material={m.bill}>
              <planeGeometry args={[0.24, 0.12]} />
            </mesh>
          )}
        </group>
      </group>
    </group>
  );
};

export const LaundromatSet: React.FC<{m: LaundromatMats; st: LaundromatState}> = ({m, st}) => {
  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow material={m.floor}>
        <planeGeometry args={[12, 12]} />
      </mesh>
      {/* Back wall + dado */}
      <mesh position={[0, 2.0, -2.2]} receiveShadow material={m.wall}>
        <boxGeometry args={[12, 4.0, 0.2]} />
      </mesh>
      <mesh position={[0, 0.55, -2.09]} receiveShadow material={m.dado}>
        <boxGeometry args={[12, 1.1, 0.04]} />
      </mesh>
      <mesh position={[0, 1.11, -2.08]} material={m.trim}>
        <boxGeometry args={[12, 0.06, 0.06]} />
      </mesh>
      {/* Side walls */}
      <mesh position={[-4.2, 2.0, 0.5]} receiveShadow material={m.wall}>
        <boxGeometry args={[0.2, 4.0, 10]} />
      </mesh>
      <mesh position={[4.2, 2.0, 0.5]} receiveShadow material={m.wall}>
        <boxGeometry args={[0.2, 4.0, 10]} />
      </mesh>

      {/* Warning Sign on back wall */}
      <group position={[-0.95, 1.92, -2.07]}>
        <mesh material={m.warn} castShadow>
          <boxGeometry args={[0.92, 0.58, 0.03]} />
        </mesh>
      </group>

      {/* Wall Clock (shows 40-min pass) */}
      <group position={[1.15, 2.05, -2.06]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={m.dark} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.05, 24]} />
        </mesh>
        <mesh position={[0, 0, 0.03]} material={m.white}>
          <circleGeometry args={[0.21, 24]} />
        </mesh>
        <group position={[0, 0, 0.035]} rotation={[0, 0, -st.clockMin * (Math.PI * 2 / 60)]}>
          <mesh position={[0, 0.07, 0]} material={m.dark}>
            <boxGeometry args={[0.02, 0.14, 0.01]} />
          </mesh>
        </group>
      </group>

      {/* Row of 3 Front-Loading Washers (center washer = hero) */}
      <Washer m={m} p={[-1.15, 0, -1.62]} spin={st.drumSpin * 0.4} water={0.35} />
      <Washer
        m={m}
        p={[0, 0, -1.62]}
        doorAngle={st.doorAngle}
        spin={st.drumSpin}
        water={st.waterLevel}
        jeansInDrum={st.jeansInDrum}
        billOnGlass={st.billOnGlass}
      />
      <Washer m={m} p={[1.15, 0, -1.62]} spin={0} water={0} />

      {/* Folding Table on right with Laundry Basket & Detergent */}
      <group position={[1.85, 0, -0.35]}>
        <mesh position={[0, 0.76, 0]} castShadow receiveShadow material={m.wood}>
          <boxGeometry args={[1.1, 0.07, 0.72]} />
        </mesh>
        {[[-0.48, -0.28], [0.48, -0.28], [-0.48, 0.28], [0.48, 0.28]].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, 0.38, lz]} castShadow material={m.trim}>
            <boxGeometry args={[0.06, 0.76, 0.06]} />
          </mesh>
        ))}
        {/* Laundry Basket */}
        <mesh position={[0.18, 0.94, 0]} castShadow material={m.basket}>
          <cylinderGeometry args={[0.26, 0.2, 0.3, 14]} />
        </mesh>
        {/* Detergent Box */}
        <mesh position={[-0.28, 0.96, 0.08]} rotation={[0, -0.3, 0]} castShadow material={m.soap}>
          <boxGeometry args={[0.24, 0.32, 0.16]} />
        </mesh>
      </group>

      {/* Soap pour particles if active */}
      {st.soapPour > 0.05 && (
        <group position={[-0.12, 0.95 - st.soapPour * 0.35, -1.08]}>
          <mesh material={m.foam}>
            <sphereGeometry args={[0.05, 8, 8]} />
          </mesh>
          <mesh position={[0.06, -0.08, 0.02]} material={m.foam}>
            <sphereGeometry args={[0.04, 8, 8]} />
          </mesh>
        </group>
      )}

      {/* Receipt in Milo's hand / foreground */}
      {st.showReceipt && (
        <group position={[-0.45, 1.05, -0.75]} rotation={[0.2, 0.2, -0.15]} scale={[1, 1 - st.receiptSoggy * 0.45, 1]}>
          <mesh material={st.receiptSoggy > 0.45 ? m.recSoggy : m.recCrisp} castShadow>
            <boxGeometry args={[0.16, 0.24, 0.01]} />
          </mesh>
        </group>
      )}
    </group>
  );
};
