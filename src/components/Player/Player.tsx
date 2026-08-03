import { Ecctrl } from "ecctrl";
import { useKeyboardControls, PerspectiveCamera, PointerLockControls, PositionalAudio } from "@react-three/drei";
import { useContext, useEffect, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { MenuContext } from "../../App";
import { CutsceneContext } from "../CutsceneManager/CutsceneManager";
import Footstep1 from '../../assets/audio/footstep_1.mp3'
import Footstep2 from '../../assets/audio/footstep_2.mp3'
import Footstep3 from '../../assets/audio/footstep_3.mp3'

export function Player() {
  const ecctrlRef = useRef<any>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const pointerRef = useRef<any>(null);
  const audioRef = useRef<any>(null);
  const currentLocation = useRef(0);
  const teleports = useRef(0);
  const amountMoved = useRef(0);

  const [, getKeys] = useKeyboardControls();

  const cameraForward = useRef(new THREE.Vector3());
  const flatForward = useRef(new THREE.Vector3());
  const buffers = useLoader(THREE.AudioLoader, [Footstep1, Footstep2, Footstep3])

  let menuLock = false;

  const menuContext = useContext(MenuContext)
  const cutsceneContext = useContext(CutsceneContext)

  useEffect(() => {
    cutsceneContext.setCutsceneValues((curr: any) => {
      let newObj = {...curr, cutsceneCameraRef: cameraRef}
      return newObj;
    })
    pointerRef.current.lock();
  }, [])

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

      if (!menuContext.isMenuOpen && !cutsceneContext.cutsceneValues.isCutscenePlaying) ecctrlRef.current?.setMovement({
        forward,
        backward,
        leftward,
        rightward,
        run,
      });
      else ecctrlRef.current?.setMovement({forward: false, backward: false, leftward: false, rightward: false, run: false});

      if (forward || backward || leftward || rightward)
        amountMoved.current += run ? 2 : 1;
      
      if (amountMoved.current > 20) {
        if (audioRef.current.isPlaying) audioRef.current.stop();
        // audioRef.current.setVolumem(0.1);
        console.log(audioRef.current);
        const randomBuffer = buffers[Math.floor(Math.random() * buffers.length)];
        audioRef.current.setBuffer(randomBuffer)
        audioRef.current.play();
        amountMoved.current = 0;
      }

    }, 32);

    return () => clearInterval(interval);
  }, [getKeys, menuContext.isMenuOpen, cutsceneContext.cutsceneValues]);

  useFrame((state, delta) => {
    if (!cameraRef.current || !ecctrlRef.current) return;

    const dir = new THREE.Vector3();
    cameraRef.current.getWorldDirection(dir);

    flatForward.current
      .copy(dir)
      .setY(0)
      .normalize();

    ecctrlRef.current.setForwardDir(flatForward.current);

    const pos = ecctrlRef.current.body.translation();
    
    currentLocation.current = pos.z;

    if (pos.y > 1) {
      ecctrlRef.current.body.setTranslation(new THREE.Vector3(pos.x, pos.y - 1, pos.z + 2), true)
      teleports.current -= 1;
    } else if (pos.y < -1) {
      ecctrlRef.current.body.setTranslation(new THREE.Vector3(pos.x, pos.y + 1, pos.z - 2), true)
      teleports.current += 1;
    }

    const targetPos = ecctrlRef.current.body.translation();
    
    const playerProgress = -(currentLocation.current + teleports.current * 2);
    // console.log(playerProgress);
    

    cameraRef.current.position.x = targetPos.x;
    cameraRef.current.position.y = targetPos.y + 0.75;
    cameraRef.current.position.z = targetPos.z;
  }, -1);


  return (
    <>
<Ecctrl
  ref={ecctrlRef}
  position={[0, 0, 0]}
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
        position={[0, 0.75, 0]}
        fov={0}
      />

      <PositionalAudio 
        url={Footstep1}
        distance={10}
        loop={false}
        ref={audioRef}
      />

      <PointerLockControls ref={pointerRef} pointerSpeed={menuContext.isMenuOpen || cutsceneContext.cutsceneValues.isCutscenePlaying ? 0 : 1} />
    </>
  );
}