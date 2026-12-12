import { handleChat } from '../server/chat.js';

export const maxDuration = 25;
export async function POST(request) { return handleChat(request); }
export function GET() {
  return Response.json({ error: 'Use POST for chat.' }, { status: 405, headers: { Allow: 'POST', 'Cache-Control': 'no-store' } });
}
