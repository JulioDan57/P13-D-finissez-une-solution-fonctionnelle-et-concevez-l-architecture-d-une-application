export interface ChatMessage {
  content: string;
  sender?: string;
  roleType?: string;
  timestamp?: string;
}