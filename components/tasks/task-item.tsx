'use client';

import { Task } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Card } from '@/components/ui/card';
import { Trash2, Edit2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}

const priorityConfig = {
  low: { label: 'Low', color: 'bg-blue-100 text-blue-800' },
  medium: { label: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
  high: { label: 'High', color: 'bg-red-100 text-red-800' },
};

export function TaskItem({
  task,
  onEdit,
  onDelete,
  onToggle,
}: TaskItemProps) {
  const config = priorityConfig[task.priority];
  const dueDate = new Date(task.dueDate);
  const formattedDate = dueDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <Card className={cn(
      'p-4 border-l-4 transition-all',
      task.completed
        ? 'border-l-gray-300 opacity-60'
        : task.priority === 'high'
        ? 'border-l-red-500'
        : task.priority === 'medium'
        ? 'border-l-yellow-500'
        : 'border-l-blue-500'
    )}>
      <div className="flex items-start gap-4">
        <Checkbox
          checked={task.completed}
          onCheckedChange={() => onToggle(task.id)}
          className="mt-1"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className={cn(
              'font-medium',
              task.completed && 'line-through text-muted-foreground'
            )}>
              {task.title}
            </h3>
            <span className="text-xs px-2 py-1 rounded-full bg-secondary">
              {task.subject}
            </span>
            <span className={cn('text-xs px-2 py-1 rounded-full', config.color)}>
              {config.label}
            </span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Due: {formattedDate}
          </p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(task)}
          >
            <Edit2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(task.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
