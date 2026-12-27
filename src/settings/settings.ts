import { readSettings, writeSettings } from "../host/storage";
import { backgroundOptions } from "./background";
import type { BackgroundChoice } from "./background";

export type Settings = { background: BackgroundChoice };

export const defaults: Settings = { background: "veil" };

type Setting = {
  id: keyof Settings;
  title: string;
  options: { id: string; title: string }[];
};


// Every settings in the menu.
export const settingList: Setting[] = [
    { id: "background", title: "Background", options: backgroundOptions },
];

export function change(settings: Settings, id: keyof Settings, value: string) {
    return { ...settings, [id]: value } as Settings;
}

export async function loadSettings(): Promise<Settings> {
    const saved = (await readSettings()) as Partial<Settings>;
    let result = defaults;
    for (const setting of settingList) {
        const match = setting.options.find((option) => option.id === saved[setting.id]);
        if (match) {
            result = change(result, setting.id, match.id);
        }
    }
    return result;
}

export function saveSettings(settings: Settings) {
    return writeSettings(settings);
}
