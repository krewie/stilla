export type BackgroundChoice = "veil" | "clock" | "both";

const ORDER: BackgroundChoice[] = ["veil", "clock", "both"];

export function nextBackground(now: BackgroundChoice): BackgroundChoice {
    return ORDER[(ORDER.indexOf(now) + 1) % ORDER.length];
}