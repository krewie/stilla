import { settingList } from "../settings/settings";
import type { Category } from "../menu/menu";

// A pretend Steam Deck
export const fakeMenu: Category[] = [
  {
    id: "games",
    title: "Games",
    items: [
      {
        id: "collections",
        title: "Collections",
        items: [
          {
            id: "short",
            title: "Short ones",
            items: [
              { id: "short-g1", title: "Paper Lanterns" },
              { id: "short-g4", title: "Little Orbit" },
            ],
          },
          { id: "col-g2", title: "Northbound" },
        ],
      },
      { id: "g1", title: "Paper Lanterns" },
      // ...the rest of your games
    ],
  },
  {
    id: "recent_games",
    title: "Recent Games",
    items: [
      { id: "rg1", title: "Final Fantasy X"},
      { id: "rg2", title: "Resident Evil 3: Last Escape"},
      { id: "rg3", title: "ビオハザートのファイル"},
    ],
  },
  {
    id: "media",
    title: "Media",
    items: [
      { id: "m1", title: "Screenshots" },
      { id: "m2", title: "Clips" },
      { id: "m3", title: "Music" },
    ],
  },
  {
    id: "friends",
    title: "Friends",
    items: [
      { id: "f1", title: "Alex" },
      { id: "f2", title: "Sam" },
      { id: "f3", title: "Robin" },
    ],
  },
  {
    id: "settings",
    title: "Settings",
    items: settingList,
  },
];