'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { TaskForm } from '@/components/tasks/task-form';
import { TaskList } from '@/components/tasks/task-list';
import { taskStorage } from '@/lib/storage';
import { Task } from '@/lib/types';

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();

  useEffect(() => {
    const data = taskStorage.getTasks();
    setTasks(data);
  }, []);

  const handleAddTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'completed'> & { id?: string; completed?: boolean }) => {
    if (taskData.id) {
      // Update existing
      taskStorage.updateTask(taskData.id, {
        title: taskData.title,
        subject: taskData.subject,
        dueDate: taskData.dueDate,
        priority: taskData.priority,
      });
    } else {
      // Add new
      const newTask: Task = {
        id: Date.now().toString(),
        title: taskData.title,
        subject: taskData.subject,
        dueDate: taskData.dueDate,
        priority: taskData.priority,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      taskStorage.addTask(newTask);
    }

    const updated = taskStorage.getTasks();
    setTasks(updated);
    setEditingTask(undefined);
  };

  const handleDeleteTask = (id: string) => {
    taskStorage.deleteTask(id);
    const updated = taskStorage.getTasks();
    setTasks(updated);
  };

  const handleToggleTask = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      taskStorage.updateTask(id, { completed: !task.completed });
      const updated = taskStorage.getTasks();
      setTasks(updated);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">My Tasks</h1>
        <Button onClick={() => { setEditingTask(undefined); setIsFormOpen(true); }} className="gap-2">
          <Plus className="w-4 h-4" />
          Add Task
        </Button>
      </div>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>
            {tasks.length} {tasks.length === 1 ? 'Task' : 'Tasks'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <TaskList
            tasks={tasks}
            onEdit={(task) => {
              setEditingTask(task);
              setIsFormOpen(true);
            }}
            onDelete={handleDeleteTask}
            onToggle={handleToggleTask}
          />
        </CardContent>
      </Card>

      <TaskForm
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSubmit={handleAddTask}
        initialTask={editingTask}
      />
    </div>
  );
}
