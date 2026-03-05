import { Task, Profile, PomodoroSession } from './types';

const TASKS_KEY = 'study_planner_tasks';
const PROFILE_KEY = 'study_planner_profile';
const POMODORO_KEY = 'study_planner_pomodoro';

export const taskStorage = {
  getTasks: (): Task[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(TASKS_KEY);
    return data ? JSON.parse(data) : [];
  },
  
  setTasks: (tasks: Task[]) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  },
  
  addTask: (task: Task) => {
    const tasks = taskStorage.getTasks();
    tasks.push(task);
    taskStorage.setTasks(tasks);
    return task;
  },
  
  updateTask: (id: string, updates: Partial<Task>) => {
    const tasks = taskStorage.getTasks();
    const index = tasks.findIndex(t => t.id === id);
    if (index !== -1) {
      tasks[index] = { ...tasks[index], ...updates };
      taskStorage.setTasks(tasks);
    }
  },
  
  deleteTask: (id: string) => {
    const tasks = taskStorage.getTasks();
    const filtered = tasks.filter(t => t.id !== id);
    taskStorage.setTasks(filtered);
  },
};

export const profileStorage = {
  getProfile: (): Profile => {
    if (typeof window === 'undefined') {
      return { name: '', course: '', college: '' };
    }
    const data = localStorage.getItem(PROFILE_KEY);
    return data ? JSON.parse(data) : { name: '', course: '', college: '' };
  },
  
  setProfile: (profile: Profile) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  },
};

export const pomodoroStorage = {
  getSession: (): PomodoroSession => {
    if (typeof window === 'undefined') {
      return { totalSessions: 0, lastSessionTime: 0 };
    }
    const data = localStorage.getItem(POMODORO_KEY);
    return data ? JSON.parse(data) : { totalSessions: 0, lastSessionTime: 0 };
  },
  
  setSession: (session: PomodoroSession) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(POMODORO_KEY, JSON.stringify(session));
  },
  
  incrementSessions: () => {
    const session = pomodoroStorage.getSession();
    session.totalSessions += 1;
    session.lastSessionTime = Date.now();
    pomodoroStorage.setSession(session);
  },
};
