'use client';

import { WeeklyCalendar } from '@/components/calendar/weekly-calendar';

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Study Calendar</h1>
      <WeeklyCalendar />
    </div>
  );
}
