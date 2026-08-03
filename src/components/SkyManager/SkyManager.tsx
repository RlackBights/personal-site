import { Sky } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useRef, useState } from "react";
import { Euler, Vector2, Vector3 } from "three";

export default function SkyManager() {
    const [sunPosition, setSunPosition] = useState<Vector3>(new Vector3(0, 90, -127));

    return (
        <>
            <Sky sunPosition={sunPosition} />
            <directionalLight castShadow position={sunPosition} intensity={2.0} shadow-mapSize={[1024*8, 1024*8]}>
                <orthographicCamera attach="shadow-camera" args={[-40, 40, 40, -40, 0.1, 500]}/>
            </directionalLight>
        </>
    )
}