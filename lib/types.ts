export interface Task {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  createdAt: string;
}

export interface Profile {
  name: string;
  course: string;
  college: string;
}

export interface PomodoroSession {
  totalSessions: number;
  lastSessionTime: number; // timestamp
}
