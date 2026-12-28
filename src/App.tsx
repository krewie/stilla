import { useEffect, useState } from "react";
import { Background } from "./background/Background";
import { change, defaults, loadSettings, saveSettings, settingList } from "./settings/settings";
import { fakeMenu } from "./host/fake";
import { useKeyboard } from "./input/useKeyboard";
import { useGamepad } from "./input/useGamepad";
import { closeFolder, levels, move, openFolder } from "./menu/menu";
import type { Action, Selection } from "./menu/menu";
import { Panel } from "./panel/Panel";
import { Xmb } from "./xmb/Xmb";

export default function App() {
  const [selection, setSelection] = useState<Selection>({
    category: 0,
    items: fakeMenu.map(() => 0),
    path: [],
  });

  const [settings, setSettings] = useState(defaults);

  const [cursor, setCursor] = useState<number | null>(null); // null = panel closed

  // Runs once, when Stilla starts
  useEffect(() => {
    loadSettings().then(setSettings);
  }, []);

  // What you're standing on, and the setting it belongs to, if it is one
  const { list, position } = levels(fakeMenu, selection)[selection.path.length];
  const item = list[position];
  const setting = settingList.find((s) => s.id === item.id);

function onAction(action: Action) {
  // While the panel is open, it gets all the buttons
  if (setting && cursor !== null) {
    if (action === "up") setCursor(Math.max(0, cursor - 1));
    if (action === "down") setCursor(Math.min(setting.options.length - 1, cursor + 1));
    if (action === "select") {
      const next = change(settings, setting.id, setting.options[cursor].id);
      setSettings(next);
      saveSettings(next);
    }
    if (action === "back") setCursor(null);
    return;
  }

  // From here on, the menu gets them
  if (action === "back") {
    setSelection(closeFolder);
    return;
  }
  if (action === "select") {
    if (setting) setCursor(setting.options.findIndex((option) => option.id === settings[setting.id]));
    else if (item.items?.length) setSelection(openFolder);
    return;
  }
  setSelection((now) => move(fakeMenu, now, action));
}

  useKeyboard(onAction);
  useGamepad(onAction, settings.confirm);

  return (
    <>
      <Background choice={settings.background} />
      <Xmb menu={fakeMenu} selection={selection} />
      <Panel
        options={setting?.options ?? []}
        current={setting ? settings[setting.id] : ""}
        cursor={cursor}
      />
    </>
  )
}