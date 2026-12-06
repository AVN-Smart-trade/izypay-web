import { serviceRequest } from './gateway';

export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatReply {
  reply: string;
  aiGenerated: boolean;
  notice: string;
}

/** Sends the recent conversation to ZivaAI and returns its reply. The backend keeps no history. */
export async function sendChat(messages: ChatTurn[], portal: string): Promise<string> {
  const { data } = await serviceRequest<ChatReply>('ai-service', '/api/v1/ai/chat', {
    method: 'POST',
    body: { messages, portal },
  });
  return data.reply;
}