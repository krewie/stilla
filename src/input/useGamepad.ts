import { useEffect, useRef } from "react";
import type { Action } from "../menu/menu";

// Button numbers on a standard controller
const BUTTONS: [number, Action][] = [
    [12, "up"],
    [13, "down"],
    [14, "left"],
    [15, "right"],
    [0, "select"],
    [1, "back"],
];

export function useGamepad(onAction: (action: Action) => void) {
    const latest = useRef(onAction);
    useEffect(() => {
        latest.current = onAction;
    });

    useEffect(() => {
        let held = new Set<Action>();
        let request = 0;

        function check() {
            const pad = navigator.getGamepads().find((p) => p !== null);
            const now = new Set<Action>();
            for (const [button, action] of BUTTONS) {
                if (pad?.buttons[button]?.pressed) {
                    now.add(action);
                }
            }
            // Only react to buttons that werent down last time
            for (const action of now) {
                if (!held.has(action)) {
                    latest.current(action);
                }
            }
            held = now;
            request = requestAnimationFrame(check);
        }
    })
}