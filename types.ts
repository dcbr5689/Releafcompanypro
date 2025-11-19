export enum Sender {
  USER = 'user',
  BOT = 'model'
}

export interface Message {
  id: string;
  text: string;
  sender: Sender;
  timestamp: Date;
  isError?: boolean;
}

export type ReleafTopic = 'general' | 'pollution' | 'deforestation' | 'underwater' | 'roblox_dev';

export interface TopicConfig {
  id: ReleafTopic;
  label: string;
  icon: string; // Lucide icon name reference
  color: string;
  systemPromptContext: string;
  description: string;
}