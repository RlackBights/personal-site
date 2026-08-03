import { RigidBody, CuboidCollider } from "@react-three/rapier";
import Model from "../Model/Model";
import { Euler, Vector3 } from "three";
import Stairs from "../Stairs/Stairs";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";

export default function World() {
  const camera = useThree((state) => state.camera);
  const cameraY = useRef(0);
  const cameraZ = useRef(0);

  const timer = useRef(0);
  const timer2 = useRef(0);

  useFrame((_, delta) => {
    timer.current += delta;
    timer2.current += delta;

    if (timer.current >= 1) {
      cameraY.current = camera.position.y;
      timer.current = 0;
    }

    if (timer2.current >= 0.01) {
      cameraZ.current = camera.position.z;
      timer2.current = 0;
    }
  }, 0);
  
  const stairBack = 10;
  const height = 5;
  const length = 5;
  const width = 4;
  
  
  return (
    <>
      {/* <Model modelLocation="/Sink.obj" position={new Vector3(0, 1, 0)} rotation={new Euler(0, Math.PI, 0)} castShadow receiveShadow/> */}

      <Stairs steps={Math.round(20 + stairBack * 4 + cameraY.current * 4)} position={new Vector3(0, -1 - stairBack + Math.round(cameraY.current), 0.75 + (stairBack - Math.round(cameraY.current)) * 2)} />


      
    <RigidBody type="fixed" colliders="trimesh">
      {/* Left wall */}
      <mesh
        position={[-width / 2, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <planeGeometry args={[length, height]} />
        <meshStandardMaterial
            color="blue"
            transparent
            opacity={0}
            depthWrite={false}
        />
      </mesh>

      {/* Right wall */}
      <mesh
        position={[width / 2, 0, 0]}
        rotation={[0, -Math.PI / 2, 0]}
      >
        <planeGeometry args={[length, height]} />
        <meshStandardMaterial
            color="blue"
            transparent
            opacity={0}
            depthWrite={false}
        />
      </mesh>
    </RigidBody>
    </>
  );
}