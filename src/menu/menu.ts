export type Item = { id: string; title: string};
export type Category = { id: string; title: string; items: Item[] };
export type Direction = "left" | "right" | "up" | "down";
export type Action = Direction | "select" | "back";

// Tells us which category we are in and our place in each
export type Selection = { category: number; items: number[] };

// a number between 0 and last position
const clamp = (n: number, last: number) => Math.max(0, Math.min(n, last));

export function move(
    menu: Category[], 
    now: Selection, 
    action: Direction): Selection {
        const step = action === "right" || action === "down" ? 1 : -1;

        if (action === "left" || action === "right") {
            return { ...now, category: clamp(now.category + step, menu.length - 1) };
        }

        const items = [...now.items];
        const last = menu[now.category].items.length - 1;
        items[now.category] = clamp(items[now.category] + step, last);
        return { ...now, items };
}