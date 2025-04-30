'use client';
import { Button } from '@/ui/button';

export default function Index() {
  const onClickDashboard = () => {
    if (typeof window !== 'undefined') {
      window.location.href = '/dashboard';
    }
  };
  return (
    <div className="flex h-screen flex-col gap-10 items-center justify-center">
      <h1 className="text-9xl text-red-950">
        <strong>Pitchto.</strong>
        <span>VC</span>
      </h1>
      <Button onClick={onClickDashboard} variant={'link'}>
        Go to Dashboard
      </Button>
    </div>
  );
}
