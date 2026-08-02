import { RigidBody, CuboidCollider } from "@react-three/rapier";

export default function World() {
  return (
    <>
      <group position={[0, -1, -8]}>
        {[0, 1, 2, 3, 4, 5].map((step) => (
          <mesh
            key={step}
            castShadow
            receiveShadow
            position={[0, step * 0.25 + 0.125, -step * 0.4]}
          >
            <boxGeometry args={[4, 0.25, 0.4]} />
            <meshStandardMaterial color="peru" />
          </mesh>
        ))}
      </group>

<RigidBody type="fixed" colliders="trimesh">
  <mesh
    position={[0, -0.28, -9]}
    rotation={[Math.atan2(0.25, 0.4), 0, 0]}
  >
    <boxGeometry args={[4, 0.05, 2.7]} />
    <meshBasicMaterial color="red" wireframe />
  </mesh>
</RigidBody>

      <RigidBody
        type="fixed"
        position={[0, -1, 0]}
        restitution={0}
        friction={1}
        colliders={false}
      >
        <CuboidCollider args={[500, 0.1, 500]} />
        <mesh receiveShadow>
          <boxGeometry args={[1000, 0.2, 1000]} />
          <meshStandardMaterial color="dimgray" />
        </mesh>
      </RigidBody>
    </>
  );
}