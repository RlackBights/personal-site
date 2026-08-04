import './Message.css';
import { createContext, type SetStateAction, useContext, useEffect, useState, type Dispatch, useRef, type RefObject } from "react";
import { CutsceneContext } from "../CutsceneManager/CutsceneManager";
import PoisonText from '../PoisonText/PoisonText';
import { events, type Choice, type GameState } from './events';

export interface PlayerValues {
    distanceWalked: RefObject<number>;
    playerProgress: RefObject<number>;
}

export const ItRemembers = createContext<PlayerValues | null>(null);

export default function It({ children }: { children: React.ReactNode }) {

    const cutsceneContext = useContext(CutsceneContext);
    function SetPlayerControls(state: boolean) {
        cutsceneContext.setCutsceneValues((curr: any) => {
            const newObj = {...curr, disableControls: !state};
            return newObj;
        });
    }
    
    const [message, setMessage] = useState("HELLO");
    const distanceWalked = useRef(0);
    const playerProgress = useRef(0);
    const messageDuration = useRef(0);
    const pauseAudio = useRef(false);
    const setupDone = useRef(false);
    const choices = useRef<Map<string, number>>(new Map<string, number>());
    const messageRef = useRef<any>(null);

    useEffect(() => {
        const audio = (document.querySelector('audio#bgmusic') as HTMLAudioElement)
        if (pauseAudio.current) audio.pause();
        messageRef.current.style.display = "flex";
        SetPlayerControls(false);
        setTimeout(() => {
            audio.play();
            messageRef.current.style.display = "none"
            SetPlayerControls(true);
        }, messageDuration.current * 1000);
    }, [message])

    useEffect(() => {
        if (cutsceneContext.cutsceneValues.isCutscenePlaying || setupDone.current) return (() => {});
        setupDone.current = true;
        
        const t = performance.now();

        function showMessage(text: string, duration: number = 3, pauseMusic: boolean = false) {
            messageDuration.current = duration;
            pauseAudio.current = pauseMusic;
            setMessage(text);
        }

        function processSignal(signal?: string) {
            if (!signal) return;
        }

        function resolveChoice(
            choices: Choice[],
            state: GameState
        ): Choice | undefined {
            const choice = choices.find(choice => choice.when(state));

            if (!choice) {
                return undefined;
            }

            // If this choice branches, keep resolving
            if (choice.choices) {
                return resolveChoice(choice.choices, state);
            }

            return choice;
        }

        function checkEvents() {
            const state: GameState = {
                time: (performance.now() - t) / 1000,
                distance: distanceWalked.current,
                playerProgress: playerProgress.current,
                choices: choices.current,
            };

            console.log(state);

            for (const event of events) {
                // Skip one-time events that have already fired
                if (event.once && choices.current.has(event.id)) {
                    continue;
                }

                // Is the event eligible?
                if (!event.when(state)) {
                    continue;
                }

                // Recursively find the final choice
                const choice = resolveChoice(event.choices, state);

                if (!choice) {
                    continue;
                }

                // Record which outcome happened
                if (event.once) {
                    choices.current.set(event.id, choice.value ?? 0);
                }

                // Execute it if it has an action
                processSignal(choice.signal?.(state));

                if (choice.message) {
                    showMessage(choice.message, choice.messageDuration || 3, choice.messagePauseAudio || false);
                }
            }
        }

        const interval = setInterval(checkEvents, 100);
        return (() => clearInterval(interval));
    }, [cutsceneContext.cutsceneValues.isCutscenePlaying])

    return (
        <ItRemembers.Provider value={{ distanceWalked: distanceWalked, playerProgress: playerProgress }}>
            <div id='message' ref={messageRef}>
                <PoisonText text={message} />
            </div>
            { children }
        </ItRemembers.Provider>
    )
}