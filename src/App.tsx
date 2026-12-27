import { act, useState } from "react";
import { Background } from "./background/Background";
import { fakeMenu } from "./host/fake";
import { useKeyboard } from "./input/useKeyboard";
import { move } from "./menu/menu";
import type { Selection } from "./menu/menu";
import { Xmb } from "./xmb/Xmb";
import { nextBackground } from "./settings/background";
import type { BackgroundChoice } from "./settings/background";

export default function App() {
  const [selection, setSelection] = useState<Selection>({
    category: 0,
    items: fakeMenu.map(() => 0),
  });

  const [background, setBackground] = useState<BackgroundChoice>("veil");

  useKeyboard((action) => {
    if (action === "select") {
      const category = fakeMenu[selection.category];
      const item = category.items[selection.items[selection.category]];
      if (item.id === "s1") setBackground(nextBackground);
      return;
    }
    setSelection((now) => move(fakeMenu, now, action));
  });

  return (
    <>
      <Background choice={background} />
      <Xmb menu={fakeMenu} selection={selection} />
    </>
  )
}