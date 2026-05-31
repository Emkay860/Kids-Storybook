export interface StoryConfig {
  protagonistName: string;
  protagonistType: string;
  protagonistAttribute: string;
  genre: string;
  theme: string;
  ageGroup: 'toddler' | 'preschool' | 'school_age';
  tone: 'funny' | 'calm' | 'adventurous' | 'whimsical';
}

export interface StoryPage {
  pageNumber: number;
  text: string;
  illustrationPrompt: string;
  imageUrl: string | null;
  voiceAudio?: string | null; // Base64 or stream URL for AI Voice
}

export interface Story {
  id: string;
  title: string;
  summary: string;
  config: StoryConfig;
  pages: StoryPage[];
  createdAt: string;
}
