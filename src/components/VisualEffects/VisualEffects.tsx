import { ASCII, ChromaticAberration, ColorAverage, DepthOfField, DotScreen, EffectComposer, N8AO, Outline, Pixelation, ToneMapping, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from 'postprocessing'
import { useContext, useEffect, useRef } from "react";
import { MenuContext } from "../../App";
import { CutsceneContext } from "../CutsceneManager/CutsceneManager";
import { Vector3 } from "three";

export default function VisualEffects() {
    const menuContext = useContext(MenuContext);
    return (
        !menuContext.isMenuOpen && <>
            <EffectComposer enableNormalPass multisampling={0}>
                <ASCII
                    cellSize={17}
                    fontSize={250}
                    color="#cda7b8"
                />
                <Vignette 
                    opacity={1.2}
                />
                <DotScreen />
                <ChromaticAberration 
                    offset={[0.002, 0.002]}
                />
            </EffectComposer>
        </>
    )
}