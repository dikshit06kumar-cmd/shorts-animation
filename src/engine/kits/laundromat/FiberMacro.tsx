import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';

export const FiberMacroSet: React.FC<{t: number}> = ({t}) => {
  const mats = useMemo(() => ({
    bg: lookToon('#f0e7d6'),
    woodPulp: lookToon('#d8c8a8'),
    cotton: lookToon('#c4d8bd'),
    linen: lookToon('#eae5d5'),
    water: new THREE.MeshBasicMaterial({color: '#6ec4e8', transparent: true, opacity: 0.72}),
    ink: lookToon('#2b2920'),
  }), []);

  // t: 0..1 across the science beat
  const melt = Math.min(1, Math.max(0, (t - 0.15) * 1.8));
  const swell = Math.min(1, Math.max(0, (t - 0.55) * 2.5));

  return (
    <group position={[12.0, 1.2, 0]}>
      {/* Backdrop wall */}
      <mesh position={[0, 0, -0.8]} receiveShadow material={mats.bg}>
        <planeGeometry args={[12, 8]} />
      </mesh>
      {/* Center divider */}
      <mesh position={[0, 0, -0.2]} material={mats.ink}>
        <boxGeometry args={[0.04, 3.6, 0.04]} />
      </mesh>

      {/* LEFT: Wood pulp short fibers breaking apart in water */}
      <group position={[-1.15, 0, 0]}>
        {[
          [-0.4, 0.4, 0.3], [0.2, 0.5, -0.4], [-0.1, 0.1, 0.8],
          [0.35, -0.2, -0.2], [-0.35, -0.3, 0.5], [0.05, -0.5, -0.6],
        ].map(([x, y, r], i) => (
          <mesh
            key={i}
            position={[
              x + (i % 2 === 0 ? -1 : 1) * melt * 0.45,
              y - melt * (0.35 + (i % 3) * 0.15),
              0,
            ]}
            rotation={[0, 0, r + melt * (i % 2 === 0 ? 0.9 : -0.9)]}
            scale={[1 - melt * 0.3, 1 - melt * 0.3, 1]}
            castShadow
            material={mats.woodPulp}
          >
            <capsuleGeometry args={[0.045, 0.28, 6, 10]} />
          </mesh>
        ))}
        {/* Water drops hitting left */}
        {[[-0.2, 0.7], [0.25, 0.3], [-0.05, -0.1]].map(([x, y], i) => (
          <mesh key={i} position={[x, y - melt * 0.3, 0.18]} material={mats.water}>
            <sphereGeometry args={[0.11, 12, 10]} />
          </mesh>
        ))}
      </group>

      {/* RIGHT: Long woven cotton & linen fibers swelling & locking tighter */}
      <group position={[1.15, 0, 0]}>
        {/* Horizontal cotton threads */}
        {[-0.45, -0.15, 0.15, 0.45].map((y, i) => (
          <mesh
            key={'h' + i}
            position={[0, y * (1 - swell * 0.18), (i % 2) * 0.04]}
            rotation={[0, 0, Math.PI / 2]}
            scale={[1 + swell * 0.42, 1, 1 + swell * 0.42]}
            castShadow
            material={mats.cotton}
          >
            <capsuleGeometry args={[0.055, 1.35, 8, 12]} />
          </mesh>
        ))}
        {/* Vertical linen threads */}
        {[-0.45, -0.15, 0.15, 0.45].map((x, i) => (
          <mesh
            key={'v' + i}
            position={[x * (1 - swell * 0.18), 0, ((i + 1) % 2) * 0.04]}
            scale={[1 + swell * 0.42, 1, 1 + swell * 0.42]}
            castShadow
            material={mats.linen}
          >
            <capsuleGeometry args={[0.055, 1.35, 8, 12]} />
          </mesh>
        ))}
        {/* Water drops absorbed on right */}
        {[[0.15, 0.45], [-0.25, -0.25]].map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0.22]} scale={1 + swell * 0.25} material={mats.water}>
            <sphereGeometry args={[0.12, 12, 10]} />
          </mesh>
        ))}
      </group>
    </group>
  );
};
