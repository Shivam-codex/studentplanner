'use client';

import { ProfileForm } from '@/components/settings/profile-form';
import { ThemeToggle } from '@/components/settings/theme-toggle';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Settings</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProfileForm />
        <ThemeToggle />
      </div>
    </div>
  );
}
