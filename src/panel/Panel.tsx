import { Check } from "lucide-react";
import "./Panel.css";

type Option = { id: string; title: string };
type Props = { options: Option[]; current: string; cursor: number | null };

// cursor is the highlighted row, or null when the panel is closed
export function Panel({ options, current, cursor }: Props) {
  return (
    <aside className={cursor === null ? "panel" : "panel open"}>
      {options.map((option, i) => (
        <p key={option.id} className={i === cursor ? "option selected" : "option"}>
          {option.title}
          {option.id === current && <Check size={20} />}
        </p>
      ))}
    </aside>
  );
}