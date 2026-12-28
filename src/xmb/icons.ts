import { Circle, Disc3, Folder, Gamepad2, Image, Images, Settings, SlidersHorizontal, User, Users } from "lucide-react";
import type { Item } from "../menu/menu";
import type { LucideIcon } from "lucide-react";

// Which icon each category gets, by its id
export const categoryIcons: Record<string, LucideIcon> = {
  games: Gamepad2,
  media: Images,
  friends: Users,
  settings: Settings,
};

export const itemIcons: Record<string, LucideIcon> = {
  games: Disc3,
  media: Image,
  friends: User,
  settings: SlidersHorizontal,
};

export function categoryIcon(categoryId: string): LucideIcon {
  return categoryIcons[categoryId] ?? Circle;
}

export function itemIcon(item: Item, categoryId: string): LucideIcon {
  if (item.items) return Folder;
  return itemIcons[categoryId] ?? Circle;
}
