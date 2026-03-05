'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { taskStorage } from '@/lib/storage';
import { Task } from '@/lib/types';
import { CheckCircle2, Clock, BookOpen, Target } from 'lucide-react';

export function OverviewCards() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const data = taskStorage.getTasks();
    setTasks(data);
  }, []);

  const completed = tasks.filter(t => t.completed).length;
  const pending = tasks.filter(t => !t.completed).length;
  const today = tasks.filter(t => {
    const dueDate = new Date(t.dueDate).toDateString();
    return dueDate === new Date().toDateString();
  }).length;

  const stats = [
    { label: 'Total Tasks', value: tasks.length, icon: BookOpen, color: 'bg-blue-500/10 text-blue-600' },
    { label: 'Completed', value: completed, icon: CheckCircle2, color: 'bg-green-500/10 text-green-600' },
    { label: 'Pending', value: pending, icon: Clock, color: 'bg-orange-500/10 text-orange-600' },
    { label: "Today's Tasks", value: today, icon: Target, color: 'bg-purple-500/10 text-purple-600' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.label} className="border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <Icon className="w-4 h-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
