// USER
export type UserRole = "admin" | "dm" | "player";

import { RACES, CLASSES, GENDERS } from "../../../questlog/src/utils/constants";

// Create types from the constants
export type Race = (typeof RACES)[number];
export type Class = (typeof CLASSES)[number];
export type Gender = (typeof GENDERS)[number];

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
}

// QUEST
export type QuestStatus = "active" | "completed";

export interface Quest {
  id: string;
  title: string;
  description?: string;
  status: QuestStatus;
  campaign: string; // campaign ID
}

// CHARACTER
export interface Character {
  id: string;
  name: string;
  class: Class;
  race: Race;
  level: number;
  player: string; // user ID
  campaign: string; // campaign ID
}

// CAMPAIGN
export interface Campaign {
  id: string;
  title: string;
  description?: string;
  dm: string; // user ID
  players: string[]; // user IDs
  quests: string[]; // quest IDs
}
