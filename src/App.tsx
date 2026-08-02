import './App.css'
import { Sky } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Physics } from '@react-three/rapier';
import { createContext, useState, type Dispatch, type SetStateAction } from 'react';
import { Vector3 } from 'three';
import { Player } from './components/Player';
import World from './components/World';
import { KeyboardControls } from "@react-three/drei";
import keyboardMap from './util/KeyboardMap';

export const MenuContext = createContext<{isMenuOpen: boolean, setIsMenuOpen: Dispatch<SetStateAction<boolean>> }>({isMenuOpen: false, setIsMenuOpen: ()=>{}});

function App() { 

  const [sunPosition, _] = useState<Vector3>(new Vector3(100, 10, 100));
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  

  return (
    <div id='canvas-container'>
      <MenuContext.Provider value={{isMenuOpen, setIsMenuOpen}}>
        <Canvas shadows>
          <Sky sunPosition={sunPosition}/>
          <ambientLight intensity={0.5} />
          <directionalLight
            castShadow
            position={sunPosition}
            intensity={2.0}
            shadow-mapSize={[2048, 2048]}
            shadow-camera-left={-40}
            shadow-camera-right={40}
            shadow-camera-top={40}
            shadow-camera-bottom={-40}
            shadow-camera-near={0.1}
            shadow-camera-far={500}
          />

          <KeyboardControls map={keyboardMap}>
            <Physics gravity={[0, -20, 0]}>

              <Player />

              <World />

            </Physics>
          </KeyboardControls>
        </Canvas>
      </MenuContext.Provider>
    </div>
  )
}

export default App
