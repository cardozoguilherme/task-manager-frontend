'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SignUpForm } from '@/components/auth/signup-form';
import { isAuthenticated } from '@/lib/auth';
import { ThemeToggle } from '@/components/theme-toggle';

export default function SignUpPage() {
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated()) {
      router.push('/tasks');
    }
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <SignUpForm />
    </div>
  );
}
