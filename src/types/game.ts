export type PlayerSide = 'challenger' | 'challenged';

export interface CardItem {
  id: string;
  answer: string;
  aliases?: string[];
  imageUrl: string;
  fallbackEmoji?: string;
  maskTop?: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  group?: string;
  maskTop?: boolean;
  lightSurface?: boolean;
  kidFriendly?: boolean;
  isCustom?: boolean;
  cards: CardItem[];
}

export interface GameSettings {
  initialTimeSec: number; // 30 | 45 | 60
  penaltySec: number; // 3 | 2 | 0
  soundEnabled: boolean;
  challengerBoostSec: number; // 0 | 5
  challengedBoostSec: number; // 0 | 5
}

export const DEFAULT_SETTINGS: GameSettings = {
  initialTimeSec: 45,
  penaltySec: 3,
  soundEnabled: true,
  challengerBoostSec: 0,
  challengedBoostSec: 0,
};

export interface PlayerConfig {
  challengerName: string;
  challengedName: string;
}

export type DuelPhase =
  | 'loading'
  | 'countdown'
  | 'playing'
  | 'verifying'
  | 'penalty'
  | 'paused'
  | 'finished';

export interface DuelHistoryEntry {
  card: CardItem;
  player: PlayerSide;
  outcome: 'correct' | 'wrong' | 'pass' | 'timeout';
}
