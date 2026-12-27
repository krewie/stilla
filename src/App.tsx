import { act, useState } from "react";
import { Background } from "./background/Background";
import { fakeMenu } from "./host/fake";
import { useKeyboard } from "./input/useKeyboard";
import { move } from "./menu/menu";
import type { Selection } from "./menu/menu";
import { Xmb } from "./xmb/Xmb";

export default function App() {
  const [selection, setSelection] = useState<Selection>({
    category: 0,
    items: fakeMenu.map(() => 0),
  });

  useKeyboard((action) => setSelection((now) => move(fakeMenu, now, action)));
  
  return (
    <>
      <Background />
      <Xmb menu={fakeMenu} selection={selection} />
    </>
  )
}