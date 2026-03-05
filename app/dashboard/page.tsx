'use client';

import { WelcomeCard } from '@/components/dashboard/welcome-card';
import { OverviewCards } from '@/components/dashboard/overview-cards';
import { ProgressBar } from '@/components/dashboard/progress-bar';
import { WeeklyCalendar } from '@/components/calendar/weekly-calendar';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <WelcomeCard />
      <OverviewCards />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <WeeklyCalendar />
        </div>
        <div>
          <ProgressBar />
        </div>
      </div>
    </div>
  );
}
