import { useContext, useEffect, useRef } from 'react'
import './Menu.css'
import { MenuContext } from '../../App'
import { CutsceneContext } from '../CutsceneManager/CutsceneManager';
import BackgroundMusic from '../../assets/audio/background_music.mp3'

const ascii = `
 @@@@@@   @@@@@@@   @@@@@@   @@@  @@@@@@@    @@@@@@   
@@@@@@@   @@@@@@@  @@@@@@@@  @@@  @@@@@@@@  @@@@@@@   
!@@         @@!    @@!  @@@  @@!  @@!  @@@  !@@       
!@!         !@!    !@!  @!@  !@!  !@!  @!@  !@!       
!!@@!!      @!!    @!@!@!@!  !!@  @!@!!@!   !!@@!!    
 !!@!!!     !!!    !!!@!!!!  !!!  !!@!@!     !!@!!!   
     !:!    !!:    !!:  !!!  !!:  !!: :!!        !:!  
    !:!     :!:    :!:  !:!  :!:  :!:  !:!      !:!   
:::: ::      ::    ::   :::   ::  ::   :::  :::: ::   
:: : :       :      :   : :  :     :   : :  :: : :`

const ascii2 = `   
8888P          dP oo          dP       d8888 
88             88             88          88 
88    .d8888b. 88 dP .d8888b. 88  .dP     88 
88    88'  \`"" 88 88 88'  \`"" 88888"      88 
88    88.  ... 88 88 88.  ... 88  \`8b.    88 
88888 \`88888P' dP dP \`88888P' dP   \`YP 88888`

export default function Menu()
{
    const menuContext = useContext(MenuContext);
    const vignetteOpacityRef = useRef(null)
    const titleRef = useRef(null);
    const clickRef = useRef(null);
    const bgmusic = useRef<any>(null);
    const cutsceneContext = useContext(CutsceneContext);
    useEffect(() => {
        cutsceneContext.setCutsceneValues((curr: any) => {
            let newObj = {...curr, vignetteOpacityRef, titleRef, clickRef, bgmusic};
            return newObj;
        })
    }, [titleRef, clickRef, vignetteOpacityRef])
    
    return (
        <>
            {menuContext.isMenuOpen &&
            <div id="menu">
                <h1>Main Menu</h1>
            </div>}
            <div id='black-overlay' style={{position: "absolute", top: 0, left: 0, width: "100vw", height: "100vh",
                zIndex: 10, backgroundColor: "black", opacity: 1}} ref={vignetteOpacityRef}></div>
            <pre id='title' ref={titleRef}>                    
                {ascii}
            </pre>
            <pre id='interact' ref={clickRef}>
                {ascii2}
            </pre>

            <audio id='bgmusic' style={{display: "none"}} src={BackgroundMusic} autoPlay={false} ref={bgmusic} />
        </>
    )
}