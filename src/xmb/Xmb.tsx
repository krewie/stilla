import type { Category, Selection } from "../menu/menu";
import { levels } from "../menu/menu";
import { fade } from "../theme/fade";
import { categoryIcon, itemIcon } from "./icons";

import "./Xmb.css";

const COLUMN = 120; // space between categories
const ROW = 56;     // space between items
const GAP = 116;     // extra jump, so earlier items land above the categories...
const FOLDER = 300; // how far everything slides to the left when a folder opens...

type Props = { menu: Category[]; selection: Selection };

export function Xmb({ menu, selection }: Props) {
    const depth = selection.path.length;
    const categoryId = menu[selection.category].id;

    return (
        <div className="xmb">
        {menu.map((category, i) => {
            const offset = i - selection.category;
            const Icon = categoryIcon(category.id);
            const hidden = depth > 0 && offset !== 0;
            return (
            <h2
                key={category.id}
                className={offset === 0 ? "category selected" : "category"}
                style={{
                transform: `translateX(${offset * COLUMN - depth * FOLDER}px)`,
                opacity: hidden ? 0 : fade(offset, 0.6),
                }}
            >
                <Icon size={48} strokeWidth={1.5} />
                <span className="label">{category.title}</span>
            </h2>
            );
        })}

        {levels(menu, selection).map(({ list, position }, level) =>
            list.map((item, i) => {
            const offset = i - position;
            const Icon = itemIcon(item, categoryId);
            const active = level === depth;
            const x = (level - depth) * FOLDER;
            const y = offset * ROW - (offset < 0 ? GAP : 0);
            // In the lists we came from, only the opened folder stays visible
            const opacity = active ? fade(offset) : offset === 0 ? 0.5 : 0;
            return (
                <p
                key={item.id}
                className={active && offset === 0 ? "item selected" : "item"}
                style={{ transform: `translate(${x}px, ${y}px)`, opacity }}
                >
                <span className="item-icon">
                    <Icon size={26} strokeWidth={1.5} />
                </span>
                {item.title}
                </p>
            );
            }),
        )}
        </div>
    );
}