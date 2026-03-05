'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { profileStorage } from '@/lib/storage';
import { Profile } from '@/lib/types';

export function ProfileForm() {
  const [profile, setProfile] = useState<Profile>({
    name: '',
    course: '',
    college: '',
  });
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const data = profileStorage.getProfile();
    setProfile(data);
  }, []);

  const handleChange = (field: keyof Profile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
    setIsSaved(false);
  };

  const handleSave = () => {
    profileStorage.setProfile(profile);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle>Profile Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            placeholder="Your name"
            value={profile.name}
            onChange={(e) => handleChange('name', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="course">Course / Year</Label>
          <Input
            id="course"
            placeholder="e.g., Bachelor of Science - Year 2"
            value={profile.course}
            onChange={(e) => handleChange('course', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="college">College / University</Label>
          <Input
            id="college"
            placeholder="Your college name"
            value={profile.college}
            onChange={(e) => handleChange('college', e.target.value)}
          />
        </div>

        <div className="flex gap-2">
          <Button onClick={handleSave}>
            {isSaved ? 'Saved!' : 'Save Profile'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
