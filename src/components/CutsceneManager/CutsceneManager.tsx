import { useFrame } from "@react-three/fiber";
import { createContext, useContext, useEffect, useRef, useState, type Dispatch, type ReactNode } from "react";

export const CutsceneContext = createContext<{cutsceneValues: any, setCutsceneValues: Dispatch<any>}>({cutsceneValues: {}, setCutsceneValues: ()=>{}});
function lerp(x: number, y: number, d: number) {
    d = 1 - Math.pow(1 - d, 3); // ease-out cubic
    return (1 - d) * x + d * y;
}

export default function CutsceneManager({ children }: { children: React.ReactNode }) {
    const [cutsceneValues, setCutsceneValues] = useState<any>({isCutscenePlaying: true, disableControls: false});
    const [userInteracted, setUserInteracted] = useState(false);
    let playCutscene = false;
    const skipCutscene = true;

    useEffect(() => {
        const interval = setInterval(() => {
            if (!userInteracted && navigator.userActivation.hasBeenActive) {
                setUserInteracted(true);
                document.querySelector('canvas')?.requestPointerLock();
            }
        }, 10);

        return () => { clearInterval(interval); }
    })

    useEffect(() => {
        if (cutsceneValues.clickRef && userInteracted) {
            cutsceneValues.clickRef.current.style.display = "none"
        }

        if (cutsceneValues.cutsceneCameraRef && cutsceneValues.vignetteOpacityRef && cutsceneValues.titleRef && !playCutscene && skipCutscene && userInteracted && cutsceneValues.isCutscenePlaying) {
            
            cutsceneValues.titleRef.current.style.opacity = 0;
            cutsceneValues.titleRef.current.style.top = `0vh`;
            cutsceneValues.cutsceneCameraRef.current.fov = 80;
            cutsceneValues.vignetteOpacityRef.current.style.opacity = 0;
            cutsceneValues.cutsceneCameraRef.current.rotation.x = Math.PI / 6;
            cutsceneValues.cutsceneCameraRef.current.updateProjectionMatrix();

            cutsceneValues.bgmusic.current.loop = true;
            cutsceneValues.bgmusic.current.volume = 0.2;
            cutsceneValues.bgmusic.current.play();
            setCutsceneValues((curr: any) => ({
                ...curr,
                isCutscenePlaying: false,
                // disableControls: false
            }));
        } else if (cutsceneValues.cutsceneCameraRef && cutsceneValues.vignetteOpacityRef && cutsceneValues.titleRef && !playCutscene && !skipCutscene && userInteracted && cutsceneValues.isCutscenePlaying) {
            playCutscene = true;
            cutsceneValues.bgmusic.current.loop = true;
            cutsceneValues.bgmusic.current.volume = 0.2;
            cutsceneValues.bgmusic.current.play();

            const titleStart = performance.now();

            

            const titleInterval = setInterval(() => {
                const t = Math.min((performance.now() - titleStart) / 5000, 1);

                if (t >= 0.6)
                {
                    cutsceneValues.titleRef.current.style.opacity = lerp(0, 1, 1 - ((t - 0.6) * 2.5));
                    cutsceneValues.titleRef.current.style.top = `${lerp(0, 50, 1 - ((t - 0.6) * 2.5))}vh`;
                    
                }
                // Handle title fade here using t
                // Example:
                // titleOpacity = lerp(1, 0, t);

                if (t >= 1) {
                    clearInterval(titleInterval);

                    const start = performance.now();

                    const interval1 = setInterval(() => {
                        const t = Math.min((performance.now() - start) / 5000, 1);

                        cutsceneValues.cutsceneCameraRef.current.fov = lerp(30, 80, t);
                        cutsceneValues.vignetteOpacityRef.current.style.opacity = lerp(1, 0, t);
                        cutsceneValues.cutsceneCameraRef.current.rotation.x = lerp(-Math.PI / 6, Math.PI / 6, t);

                        cutsceneValues.cutsceneCameraRef.current.updateProjectionMatrix();

                        if (t >= 1) {
                            clearInterval(interval1);

                            setCutsceneValues((curr: any) => ({
                                ...curr,
                                isCutscenePlaying: false,
                                // disableControls: false
                            }));

                            console.log("Cutscene finished");
                        }
                    }, 10);
                }
            }, 10);
        }

    }, [cutsceneValues, userInteracted]);
    
    return (
        <CutsceneContext.Provider value={{cutsceneValues, setCutsceneValues}}>
            { children }
        </CutsceneContext.Provider>
    )
}