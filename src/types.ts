export type DateMood = 'fancy' | 'cozy' | 'explore' | 'surprise';
export type ConfettiIntensity = 'sprinkle' | 'moderate' | 'heavy' | 'nuclear';

export interface DateConfig {
  mood: DateMood;
  food: string;
  date: string;
  time: string;
  perks: string[];
  customQuestion: string;
  voiceMemoUrl?: string; // Base64 audio url or object URL to play back
  confettiIntensity: ConfettiIntensity;
}

export type AppPhase = 'asking' | 'confirming' | 'planning' | 'ticket';
