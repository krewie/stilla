export type ConfirmChoice = "bottom" | "right";

export const confirmOptions: { id: ConfirmChoice; title: string }[] = [
  { id: "bottom", title: "X / A" },
  { id: "right", title: "Circle / B" },
];