// USER
export type UserRole = "admin" | "dm" | "player";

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
  class: string; // or stricter if you import constants
  race: string; // same here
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
