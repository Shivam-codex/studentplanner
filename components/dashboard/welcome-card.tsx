'use client';

import { useEffect, useState } from 'react';
import { profileStorage } from '@/lib/storage';
import { Profile } from '@/lib/types';

export function WelcomeCard() {
  const [profile, setProfile] = useState<Profile>({ name: '', course: '', college: '' });

  useEffect(() => {
    const data = profileStorage.getProfile();
    setProfile(data);
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border border-primary/20 p-6 mb-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-2">
        {getGreeting()}, {profile.name || 'Student'}! 👋
      </h1>
      <p className="text-muted-foreground">
        {profile.course && profile.course + ' • '}
        {profile.college || 'Welcome back to your study space'}
      </p>
    </div>
  );
}
