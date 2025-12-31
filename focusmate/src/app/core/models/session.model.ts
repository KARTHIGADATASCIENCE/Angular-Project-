export interface Session {
  id: string;
  taskId?: string;
  startedAt: string;
  durationSec: number;
  type: 'work' | 'short-break' | 'long-break';
}
