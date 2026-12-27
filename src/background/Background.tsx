import { useEffect, useRef } from "react";
import type { BackgroundChoice } from "../settings/background";
import "./Background.css";

const LOOKS = {
  veil: { scene: { value: "veil" }, clock: { value: "off" } },
  clock: { scene: { value: "none" }, clock: { value: "glass" } },
  both: { scene: { value: "veil" }, clock: { value: "glass" } },
};

export function Background({ choice }: { choice: BackgroundChoice }) {
  const frame = useRef<HTMLIFrameElement>(null);

  function apply() {
    const page = frame.current?.contentWindow as any;
    page?.wallpaperPropertyListener?.applyUserProperties(LOOKS[choice]);
  }

  useEffect(apply, [choice]);

  return (
    <iframe
      ref={frame}
      className="background"
      src="/background/index.html"
      title="Background"
      tabIndex={-1}
      onLoad={apply}
    />
  );
}