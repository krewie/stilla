import { readSettings, writeSettings } from "../host/storage";
import { backgroundOptions } from "./background";
import type { BackgroundChoice } from "./background";

export type Settings = { background: BackgroundChoice };

export const defaults: Settings = { background: "veil" };

export async function loadSettings(): Promise<Settings> {
  const saved = (await readSettings()) as Partial<Settings>;
  const match = backgroundOptions.find((option) => option.id === saved.background);
  return { background: match?.id ?? defaults.background };
}

export function saveSettings(settings: Settings) {
  return writeSettings(settings);
}