// save settings etc, pc version, on the deck, this becomes a real file in Stillas own folder.

const KEY = "stilla.settings";

export async function readSettings(): Promise<object> {
    try {
        return JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {};
    } catch {
        return {}; // broken data, start fresh
    }
}

export async function writeSettings(settings: object): Promise<void> {
    localStorage.setItem(KEY, JSON.stringify(settings));
}