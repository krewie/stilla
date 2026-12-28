import { useEffect, useRef } from "react";
import type { Action } from "../menu/menu";
import type { ConfirmChoice } from "../settings/confirm";

// Button numbers on a standard controller
function buttonsFor(confirm: ConfirmChoice): [number, Action][] {
  return [
    [12, "up"],
    [13, "down"],
    [14, "left"],
    [15, "right"],
    [0, confirm === "bottom" ? "select" : "back"],
    [1, confirm === "bottom" ? "back" : "select"],
  ];
}

export function useGamepad(onAction: (action: Action) => void, confirm: ConfirmChoice) {
    console.log("confirm is", confirm);
  // Always the newest version of both, so the loop below never has to restart
  const latest = useRef({ onAction, confirm });
  useEffect(() => {
    latest.current = { onAction, confirm };
  });

  useEffect(() => {
    let held = new Set<number>();
    let request = 0;

    function check() {
      const pad = navigator.getGamepads().find((p) => p !== null);
      const now = new Set<number>();
      for (const [button, action] of buttonsFor(latest.current.confirm)) {
        if (!pad?.buttons[button]?.pressed) continue;
        now.add(button);
        // Only react to buttons that weren't down last time
        if (!held.has(button)) latest.current.onAction(action);
      }
      held = now;
      request = requestAnimationFrame(check);
    }

    request = requestAnimationFrame(check); // start looking
    return () => cancelAnimationFrame(request); // stop when Stilla closes
  }, []);
}