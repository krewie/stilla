export type Item = { id: string; title: string; items?: Item[] };
export type Category = { id: string; title: string; items: Item[] };
export type Direction = "left" | "right" | "up" | "down";
export type Action = Direction | "select" | "back";

// Tells us which category we are in and our place in each
export type Selection = { category: number; items: number[]; path: number[] };

// one list on screen and where we are in it
export type Level = { list: Item[]; position: number };

// a number between 0 and last position
const clamp = (n: number, last: number) => Math.max(0, Math.min(n, last));

// Every open list, from category down to the folder we are in
export function levels(menu: Category[], now: Selection): Level[] {

  let level: Level = { 
    list: menu[now.category].items, 
    position: now.items[now.category],
};

    const all = [level];

    for (const position of now.path) {
        level = { list: level.list[level.position].items ?? [], position };
        all.push(level);
    }
    return all;
}

export function openFolder(now: Selection): Selection {
  return { ...now, path: [...now.path, 0] };
}

export function closeFolder(now: Selection): Selection {
  return { ...now, path: now.path.slice(0, -1) };
}

export function move(menu: Category[], now: Selection, action: Direction): Selection {
  const inFolder = now.path.length > 0;
  const step = action === "right" || action === "down" ? 1 : -1;

  if (action === "left" || action === "right") {
    if (inFolder) return action === "left" ? closeFolder(now) : now;
    return { ...now, category: clamp(now.category + step, menu.length - 1) };
  }

  const { list, position } = levels(menu, now)[now.path.length];
  const next = clamp(position + step, list.length - 1);
  if (inFolder) return { ...now, path: [...now.path.slice(0, -1), next] };

  const items = [...now.items];
  items[now.category] = next;
  return { ...now, items };
}