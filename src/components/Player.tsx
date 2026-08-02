import { Ecctrl } from "ecctrl";
import { useKeyboardControls, PerspectiveCamera, PointerLockControls } from "@react-three/drei";
import { useContext, useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MenuContext } from "../App";

export function Player() {
  const ecctrlRef = useRef<any>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);

  const [, getKeys] = useKeyboardControls();

  const cameraForward = useRef(new THREE.Vector3());
  const flatForward = useRef(new THREE.Vector3());

  let menuLock = false;

  const menuContext = useContext(MenuContext)

  useEffect(() => {
    const interval = setInterval(() => {
      const {
        forward,
        backward,
        leftward,
        rightward,
        run,
        menu
      } = getKeys();

      ecctrlRef.current?.setMovement({
        forward,
        backward,
        leftward,
        rightward,
        run,
      });

      if (menu && !menuLock)
      {
        menuContext.setIsMenuOpen((curr) => {
          console.log("Menu state set to " + !curr);
          return !curr;
        });
        menuLock = true;
      } else if (!menu && menuLock)
      {
        menuLock = false
      }

    }, 32);

    return () => clearInterval(interval);
  }, [getKeys]);


  useFrame(() => {
    if (!cameraRef.current || !ecctrlRef.current) return;

    // Camera-relative movement direction
    cameraRef.current.getWorldDirection(cameraForward.current);

    flatForward.current
      .copy(cameraForward.current)
      .setY(0)
      .normalize();

    ecctrlRef.current.setForwardDir(flatForward.current);


    // Attach camera to player head
    const pos = ecctrlRef.current.currPos;

    cameraRef.current.position.set(
      pos.x,
      pos.y + 0.75,
      pos.z
    );
  });


  return (
    <>
<Ecctrl
  ref={ecctrlRef}
  position={[0, 2, 0]}
  autoBalance={true}
  useCustomForward={true}
  lockForward={true}

  // Reduce hover correction
  floatHeight={0.0}
  springK={0}
  dampingC={10}

  // Keep slope support
  slopeMaxAngle={Math.PI / 3}
  slideGripFactor={1}

  // Reduce acceleration spikes
  jumpVel={0}
  enableToggleRun={false}
/>

      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        position={[1, 2.7, 1]}
      />

      <PointerLockControls />
    </>
  );
}