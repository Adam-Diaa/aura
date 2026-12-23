import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF, Line } from '@react-three/drei';
import * as THREE from 'three';
import { MODEL_URL } from '../config.js';

// Built-in placeholder heart (replaced by MODEL_URL when set).
function MockHeart({ glow }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    ref.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 4) ** 8 * 0.03);
  });
  const mat = (c, glowing) => (
    <meshStandardMaterial color={c} transparent opacity={0.55} roughness={0.4}
      emissive={glowing ? '#2dd4bf' : '#000'} emissiveIntensity={glowing ? 0.35 : 0} />
  );
  return (
    <group ref={ref}>
      <mesh name="left_ventricle" position={[0.25, -0.2, 0]} scale={[0.75, 1.1, 0.7]}>
        <sphereGeometry args={[1, 48, 48]} />{mat('#8a2236', glow)}
      </mesh>
      <mesh name="right_ventricle" position={[-0.65, -0.1, 0.15]} scale={[0.55, 0.9, 0.55]}>
        <sphereGeometry args={[1, 48, 48]} />{mat('#6d1b2c', false)}
      </mesh>
      <mesh name="left_atrium" position={[0.5, 0.95, -0.2]} scale={[0.4, 0.35, 0.4]}>
        <sphereGeometry args={[1, 32, 32]} />{mat('#5a1626', false)}
      </mesh>
      <mesh name="right_atrium" position={[-0.7, 0.8, 0]} scale={[0.4, 0.35, 0.4]}>
        <sphereGeometry args={[1, 32, 32]} />{mat('#5a1626', false)}
      </mesh>
    </group>
  );
}

// Your .glb is centered and resized automatically so any model fits the view.
function GlbHeart() {
  const { scene } = useGLTF(MODEL_URL);
  const { scale, offset } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const s = 3 / box.getSize(new THREE.Vector3()).length();
    return { scale: s, offset: box.getCenter(new THREE.Vector3()).multiplyScalar(-s) };
  }, [scene]);
  return <group position={offset} scale={scale}><primitive object={scene} /></group>;
}

// Picks a random point on the heart surface each time roundKey changes:
// shoots a ray at the heart from a random direction and keeps the first hit.
function TargetPicker({ heartRef, roundKey, onTarget, facingOnly }) {
  const { camera } = useThree();
  useEffect(() => {
    const group = heartRef.current;
    if (roundKey == null || !group) return;
    group.updateWorldMatrix(true, true);
    const rc = new THREE.Raycaster();
    const view = camera.position.clone().normalize();
    for (let i = 0; i < 50; i++) {
      const d = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5);
      if (d.lengthSq() < 0.01) continue;
      d.normalize();
      if (facingOnly && d.dot(view) < 0.1) continue; // optional: only the side facing the camera
      rc.set(d.clone().multiplyScalar(20), d.clone().negate());
      const hit = rc.intersectObject(group, true)[0];
      if (hit) { onTarget(hit.point.toArray()); return; }
    }
  }, [roundKey]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

// The white point you shoot. The visible dot is small, but an invisible larger
// sphere around it catches the click so it is not impossible to hit.
function Target({ position, onHit }) {
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[0.035, 24, 24]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.8} />
      </mesh>
      <mesh onClick={(e) => { e.stopPropagation(); onHit?.(); }}
        onPointerOver={() => (document.body.style.cursor = 'crosshair')}
        onPointerOut={() => (document.body.style.cursor = 'auto')}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}

const Dot = ({ position, color, size = 0.05 }) => (
  <mesh position={position}>
    <sphereGeometry args={[size, 24, 24]} />
    <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
  </mesh>
);

// props:
//  onSurfaceClick(point, meshName) - fired when the heart is clicked
//  roundKey / onTarget - new random point each time roundKey changes (null = no point)
//  guess  - the player's marker [x,y,z]      target - the white point [x,y,z]
export default function HeartScene({ glow, onSurfaceClick, roundKey, onTarget, onHit, facingOnly, guess, target, showLine }) {
  const heartRef = useRef();
  return (
    <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <Suspense fallback={null}>
        <group ref={heartRef}
          onClick={(e) => { e.stopPropagation(); onSurfaceClick?.(e.point.toArray(), e.object.name); }}>
          {MODEL_URL ? <GlbHeart /> : <MockHeart glow={glow} />}
        </group>
        <TargetPicker heartRef={heartRef} roundKey={roundKey} onTarget={onTarget} facingOnly={facingOnly} />
      </Suspense>
      {guess && <Dot position={guess} color="#2dd4bf" />}
      {target && <Target position={target} onHit={onHit} />}
      {showLine && guess && target && <Line points={[guess, target]} color="#94a3b8" lineWidth={1.5} dashed dashSize={0.05} gapSize={0.04} />}
      <OrbitControls enablePan={false} minDistance={2.5} maxDistance={8} />
    </Canvas>
  );
}
