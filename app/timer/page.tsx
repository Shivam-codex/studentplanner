'use client';

import { PomodoroTimer } from '@/components/timer/pomodoro-timer';

export default function TimerPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Study Timer</h1>
      <div className="flex justify-center">
        <div className="w-full max-w-md">
          <PomodoroTimer />
        </div>
      </div>
    </div>
  );
}
