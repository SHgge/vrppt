import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Sparkles, Torus } from "@react-three/drei";
import * as THREE from "three";

/**
 * A stylized VR headset (visor + glowing lenses + over-head strap) that slowly
 * auto-rotates and parallaxes toward the pointer, gently bobbing. Built from
 * primitives in the brand's cyan/teal glow palette. Deliberately low-poly to
 * hold 60fps. Replaces the earlier abstract "portal" so the hero reads clearly
 * as VR.
 */
function HeadsetScene() {
  const group = useRef<THREE.Group>(null);

  // Over-the-head strap: a smooth tube arcing from the visor's top sides up and
  // slightly back, so it never crosses the face.
  const strapCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.05, 0.32, -0.08),
        new THREE.Vector3(-0.95, 0.95, -0.5),
        new THREE.Vector3(0, 1.22, -0.78),
        new THREE.Vector3(0.95, 0.95, -0.5),
        new THREE.Vector3(1.05, 0.32, -0.08),
      ]),
    []
  );

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    g.rotation.y += delta * 0.32;
    g.rotation.x = THREE.MathUtils.lerp(
      g.rotation.x,
      -0.12 + state.pointer.y * 0.25,
      0.05
    );
    g.rotation.z = THREE.MathUtils.lerp(
      g.rotation.z,
      -state.pointer.x * 0.14,
      0.05
    );
    g.position.y = Math.sin(t * 0.9) * 0.06;
  });

  return (
    <group ref={group} rotation={[0, -0.5, 0]} scale={1.05}>
      {/* Visor housing */}
      <RoundedBox args={[2.4, 1.25, 0.95]} radius={0.3} smoothness={5}>
        <meshStandardMaterial
          color="#0b1c3c"
          emissive="#0a3766"
          emissiveIntensity={0.4}
          metalness={0.7}
          roughness={0.28}
        />
      </RoundedBox>

      {/* Front faceplate — darker glossy panel */}
      <RoundedBox
        args={[2.02, 1.0, 0.12]}
        radius={0.22}
        smoothness={5}
        position={[0, 0, 0.46]}
      >
        <meshStandardMaterial
          color="#06101f"
          emissive="#0a2b50"
          emissiveIntensity={0.35}
          metalness={0.85}
          roughness={0.18}
        />
      </RoundedBox>

      {/* Glowing brow accent line across the faceplate */}
      <RoundedBox
        args={[1.5, 0.07, 0.06]}
        radius={0.03}
        smoothness={3}
        position={[0, 0.34, 0.55]}
      >
        <meshStandardMaterial
          color="#00C2CB"
          emissive="#00C2CB"
          emissiveIntensity={1.6}
          toneMapped={false}
        />
      </RoundedBox>

      {/* Sensor / camera dots on the faceplate */}
      {[
        [-0.78, -0.28],
        [0.78, -0.28],
        [0, -0.34],
      ].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0.55]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshStandardMaterial
            color="#7FDDFF"
            emissive="#7FDDFF"
            emissiveIntensity={1.8}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Eye-side lenses (rim + glowing core), revealed as the headset turns */}
      {[-0.55, 0.55].map((x) => (
        <group key={x} position={[x, -0.04, -0.5]}>
          <Torus args={[0.32, 0.055, 16, 48]}>
            <meshStandardMaterial
              color="#00C2CB"
              emissive="#00C2CB"
              emissiveIntensity={1.3}
              metalness={0.4}
              roughness={0.3}
            />
          </Torus>
          <mesh position={[0, 0, -0.05]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.29, 0.29, 0.04, 32]} />
            <meshStandardMaterial
              color="#9AE7FF"
              emissive="#7FDDFF"
              emissiveIntensity={2.2}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}

      {/* Over-head strap */}
      <mesh>
        <tubeGeometry args={[strapCurve, 64, 0.07, 14, false]} />
        <meshStandardMaterial
          color="#0e2547"
          emissive="#00BFFF"
          emissiveIntensity={0.35}
          metalness={0.6}
          roughness={0.4}
        />
      </mesh>

      {/* Faint ambient ring — echoes the site's tech motif */}
      <Torus args={[2.35, 0.012, 16, 120]} rotation={[Math.PI / 2.3, 0.3, 0]}>
        <meshBasicMaterial color="#00C2CB" transparent opacity={0.32} />
      </Torus>

      <Sparkles
        count={46}
        scale={6.5}
        size={2.1}
        speed={0.3}
        color="#7FDDFF"
        opacity={0.7}
      />
    </group>
  );
}

/**
 * R3F canvas wrapper. Lazy-loaded and only mounted on capable desktops
 * (see `useAllow3D`), so three.js never ships to phones / reduced-motion users.
 */
export default function VrPortal() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.55} />
      <pointLight position={[4, 4, 5]} intensity={32} color="#00BFFF" />
      <pointLight position={[-4, -2, 3]} intensity={20} color="#00C2CB" />
      <pointLight position={[0, 1, -4]} intensity={12} color="#7FDDFF" />
      <HeadsetScene />
    </Canvas>
  );
}
