import { useEffect, useState } from "react";
import { Background } from "./background/Background";
import { backgroundOptions } from "./settings/background";
import { defaults, loadSettings, saveSettings } from "./settings/settings";
import { fakeMenu } from "./host/fake";
import { useKeyboard } from "./input/useKeyboard";
import { move } from "./menu/menu";
import type { Selection } from "./menu/menu";
import { Panel } from "./panel/Panel";
import { Xmb } from "./xmb/Xmb";

export default function App() {
  const [selection, setSelection] = useState<Selection>({
    category: 0,
    items: fakeMenu.map(() => 0),
  });

  const [settings, setSettings] = useState(defaults);

  const [cursor, setCursor] = useState<number | null>(null); // null = panel closed

  // Runs once, when Stilla starts
  useEffect(() => {
    loadSettings().then(setSettings);
  }, []);

  useKeyboard((action) => {
    // While the panel is open, it gets all the buttons
    if (cursor !== null) {
      if (action === "up") setCursor(Math.max(0, cursor - 1));
      if (action === "down") setCursor(Math.min(backgroundOptions.length - 1, cursor + 1));
      if (action === "select") {
          const next = { ...settings, background: backgroundOptions[cursor].id };
          setSettings(next);
          saveSettings(next);
      }
      if (action === "back") setCursor(null);
      return;
    }

    if (action === "back") return;
    if (action === "select") {
      const category = fakeMenu[selection.category];
      const item = category.items[selection.items[selection.category]];
      if (item.id === "s1") {
        setCursor(backgroundOptions.findIndex((option) => option.id === settings.background));
      }
      return;
    }
    setSelection((now) => move(fakeMenu, now, action));
  });

  return (
    <>
      <Background choice={settings.background} />
      <Xmb menu={fakeMenu} selection={selection} />
      <Panel options={backgroundOptions} current={settings.background} cursor={cursor} />
    </>
  )
}