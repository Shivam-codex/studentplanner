'use client';

import { useEffect, useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { pomodoroStorage } from '@/lib/storage';
import { cn } from '@/lib/utils';

export function PomodoroTimer() {
  const [isStudy, setIsStudy] = useState(true);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const session = pomodoroStorage.getSession();
    setSessions(session.totalSessions);
  }, []);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            if (isStudy) {
              pomodoroStorage.incrementSessions();
              setSessions(prev => prev + 1);
            }
            setIsStudy(!isStudy);
            return isStudy ? 5 * 60 : 25 * 60;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, isStudy]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(isStudy ? 25 * 60 : 5 * 60);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const displayTime = `${minutes.toString().padStart(2, '0')}:${seconds
    .toString()
    .padStart(2, '0')}`;

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle>Pomodoro Study Timer</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-center">
          <div className={cn(
            'rounded-full w-48 h-48 flex items-center justify-center transition-colors',
            isStudy
              ? 'bg-primary/10 border-4 border-primary'
              : 'bg-green-500/10 border-4 border-green-500'
          )}>
            <div className="text-center">
              <div className="text-6xl font-bold font-mono">{displayTime}</div>
              <p className={cn(
                'text-lg font-semibold mt-2',
                isStudy ? 'text-primary' : 'text-green-600'
              )}>
                {isStudy ? 'Study Time' : 'Break Time'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <Button
            size="lg"
            onClick={toggleTimer}
            className="gap-2"
          >
            {isRunning ? (
              <>
                <Pause className="w-5 h-5" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Start
              </>
            )}
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={resetTimer}
            className="gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="bg-secondary rounded-lg p-4">
            <p className="text-sm text-muted-foreground">Completed Sessions</p>
            <p className="text-3xl font-bold">{sessions}</p>
          </div>
          <div className="bg-secondary rounded-lg p-4">
            <p className="text-sm text-muted-foreground">Total Focus Time</p>
            <p className="text-3xl font-bold">{Math.floor(sessions * 25)} min</p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground text-center">
          Each study session is 25 minutes, followed by a 5-minute break.
        </p>
      </CardContent>
    </Card>
  );
}
