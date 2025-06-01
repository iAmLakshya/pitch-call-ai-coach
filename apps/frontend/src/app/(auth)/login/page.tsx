'use client';
import { UserAuthForm } from '@/components/auth/auth-form';
import { AuthPageLayout } from '@/components/auth/auth-page';
import { SplashLanding } from '@/components/splash-landing';
import { useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';

export default function LoginPage() {
  return (
    <Suspense>
      <LoginPageContent />
    </Suspense>
  );
}

const LoginPageContent = () => {
  const [splashVisible, setSplashVisible] = useState(true);
  const searchParams = useSearchParams();
  const skipIntro = searchParams.get('skipIntro');

  if (splashVisible && !skipIntro) {
    return <SplashLanding onProceed={() => setSplashVisible(false)} />;
  }
  return (
    <AuthPageLayout>
      <UserAuthForm />
    </AuthPageLayout>
  );
};
