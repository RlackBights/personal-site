interface KeyboardEntry {
    name: string,
    keys: string[]
}

const keyboardMap: Array<KeyboardEntry> = [
    { name: "forward", keys: ["KeyW"] },
    { name: "backward", keys: ["KeyS"] },
    { name: "leftward", keys: ["KeyA"] },
    { name: "rightward", keys: ["KeyD"] },
    { name: "run", keys: ["ShiftLeft"] },
    { name: "menu", keys: ["KeyE"]}
];

export default keyboardMap;