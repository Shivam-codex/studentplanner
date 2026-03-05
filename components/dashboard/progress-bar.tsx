'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { taskStorage } from '@/lib/storage';
import { Task } from '@/lib/types';

export function ProgressBar() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const data = taskStorage.getTasks();
    setTasks(data);
  }, []);

  const completed = tasks.filter(t => t.completed).length;
  const total = tasks.length || 1;
  const percentage = Math.round((completed / total) * 100);

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle>Study Goals Progress</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Overall Completion</span>
            <span className="font-semibold">{percentage}%</span>
          </div>
          <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
            <div
              className="bg-primary h-full transition-all duration-300 ease-out"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="bg-primary/10 rounded p-2">
            <p className="text-muted-foreground text-xs">Completed</p>
            <p className="font-bold">{completed}</p>
          </div>
          <div className="bg-secondary rounded p-2">
            <p className="text-muted-foreground text-xs">Remaining</p>
            <p className="font-bold">{total - completed}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
