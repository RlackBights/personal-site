import './App.css'
import { AsciiRenderer, Sky } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Physics } from '@react-three/rapier';
import { createContext, useState, type Dispatch, type SetStateAction } from 'react';
import { Vector3 } from 'three';
import { Player } from './components/Player/Player';
import World from './components/World/World';
import { KeyboardControls } from "@react-three/drei";
import keyboardMap from './util/KeyboardMap';
import Menu from './components/Menu/Menu';
import VisualEffects from './components/VisualEffects/VisualEffects';
import CutsceneManager from './components/CutsceneManager/CutsceneManager';
import SkyManager from './components/SkyManager/SkyManager';
import It from './components/It/It';

export const MenuContext = createContext<{isMenuOpen: boolean, setIsMenuOpen: Dispatch<SetStateAction<boolean>> }>({isMenuOpen: false, setIsMenuOpen: ()=>{}});

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  return (
    <div id='canvas-container'>
      <CutsceneManager>
        <It>
          <MenuContext.Provider value={{isMenuOpen, setIsMenuOpen}}>
            <Canvas shadows dpr={[1, 1.5]} style={{pointerEvents: isMenuOpen ? "none" : "all"}}>
              <ambientLight intensity={0.1} />
              <SkyManager />

              <KeyboardControls map={keyboardMap}>
                <Physics gravity={[0, -20, 0]}>

                    <Player />
                    <World />

                </Physics>
              </KeyboardControls>

              <VisualEffects />
            </Canvas>
            <Menu />
          </MenuContext.Provider>
        </It>
      </CutsceneManager>
    </div>
  )
}

export default App
