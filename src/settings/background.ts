export type BackgroundChoice = "veil" | "clock" | "both";

export const backgroundOptions: { id: BackgroundChoice; title: string }[] = [
  { id: "veil", title: "Veil" },
  { id: "clock", title: "Clock" },
  { id: "both", title: "Veil and clock" },
];