export type Screen = 'splash' | 'onboarding' | 'game' | 'success' | 'rewards' | 'redeem' | 'profile';

export interface Reward {
  id: string;
  title: string;
  description: string;
  points: number;
  image: string;
  color?: string;
  textColor?: string;
}

export interface HistoryItem {
  id: string;
  title: string;
  location: string;
  points: number;
  date: string;
  type: 'reward' | 'game';
}
