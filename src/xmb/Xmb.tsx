import type { Category, Selection } from "../menu/menu";
import "./Xmb.css";

const COLUMN = 160; // space between categories
const ROW = 56;     // space between items
const GAP = 60;     // extra jump, so earlier items land above the categories...

type Props = { menu: Category[]; selection: Selection };

export function Xmb({ menu, selection }: Props) {
    const items = menu[selection.category].items;
    const selected = selection.items[selection.category];

    return (
        <div className="xmb">
            {menu.map((category, i) => {
                const offset = i - selection.category;
                return (
                    <h2 key={category.id}
                        className={offset === 0 ? "category selected" : "category"}
                        style={{ transform: `translateX(${offset * COLUMN}px)` }}
                        >
                            {category.title}
                        </h2>
                );
            })}

            {items.map((item, i) => {
                const offset = i - selected;
                const y = offset * ROW - (offset < 0 ? GAP : 0);
                return (
                    <p key={item.id}
                        className={offset === 0 ? "item selected" : "item"}
                        style={{ transform: `translateY(${y}px)` }}
                        >
                        {item.title}
                        </p>
                );
            })}
        </div>
    );
}