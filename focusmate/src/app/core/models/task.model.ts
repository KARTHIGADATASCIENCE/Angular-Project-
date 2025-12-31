export interface Task {
  id: string;
  title: string;
  notes?: string;
  category?: string;
  estimatedPomodoros?: number;
  completedPomodoros?: number;
  isDone: boolean;
  createdAt: string;
  updatedAt?: string;
}
