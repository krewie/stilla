import { expect, test } from "vitest";
import { closeFolder, levels, move, openFolder } from "./menu";
import type { Category, Selection } from "./menu";

const menu: Category[] = [
    {
        id: "games",
        title: "Games",
        items: [
        { id: "folder", title: "Folder", items: [{ id: "a", title: "A" }, { id: "b", title: "B" }] },
        { id: "c", title: "C" },
        ],
    },
    {
    id: "media",
    title: "Media",
    items: [
        { id: "d", title: "D" },
        { id: "album", title: "Album", items: [{ id: "e", title: "E" }] },
    ],
    },
];

const start: Selection = { category: 0, items: [0, 0], path: [] };

function current(now: Selection) {
    const { list, position } = levels(menu, now)[now.path.length];
    return list[position].id;
}

test("stops at the top and the bottom", () => {
  expect(current(move(menu, start, "up"))).toBe("folder");
  const bottom = move(menu, start, "down");
  expect(current(move(menu, bottom, "down"))).toBe("c");
});

test("remembers the place in each category", () => {
  let now = move(menu, start, "down");
  now = move(menu, now, "right");
  expect(current(now)).toBe("d");
  now = move(menu, now, "left");
  expect(current(now)).toBe("c");
});

test("goes into a folder and back out", () => {
  let now = openFolder(start);
  expect(current(now)).toBe("a");
  now = move(menu, now, "down");
  expect(current(now)).toBe("b");
  expect(current(closeFolder(now))).toBe("folder");
});

test("left leaves a folder and stays in the same category", () => {
  const onAlbum: Selection = { category: 1, items: [0, 1], path: [] };
  let now = openFolder(onAlbum);
  expect(current(now)).toBe("e");

  now = move(menu, now, "left");
  expect(current(now)).toBe("album");
  expect(now.category).toBe(1);
});