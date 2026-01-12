
export interface Trail {
  id: string;
  name: string;
  location: string;
  distance: string;
  elevationGain: string;
  rating: number;
  imageUrl: string;
  tag?: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  isAiAvailable?: boolean;
}

export enum Tab {
  EXPLORE = 'explore',
  SAVED = 'saved',
  AIGUIDE = 'aiguide',
  SAFETY = 'safety'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
