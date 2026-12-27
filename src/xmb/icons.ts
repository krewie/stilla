import { Gamepad2, Images, Settings, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Which icon each category gets, by its id
export const icons: Record<string, LucideIcon> = {
  games: Gamepad2,
  media: Images,
  friends: Users,
  settings: Settings,
};