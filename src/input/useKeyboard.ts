import { useEffect } from "react";
import type { Action } from "../menu/menu";

const KEYS: Record<string, Action> = {
    ArrowLeft: "left",
    ArrowRight: "right",
    ArrowUp: "up",
    ArrowDown: "down",
    Enter: "select",
    Escape: "back",
};

export function useKeyboard(onAction: (action: Action) => void) {
    useEffect(() => {
        const onKey = (event: KeyboardEvent) => {
            const action = KEYS[event.key];
            if (!action) return;
            event.preventDefault();
            onAction(action);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onAction]);
}