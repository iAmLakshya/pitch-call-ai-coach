'use client';
import { AuthPageLayout } from '@/components/auth/auth-page';
import { UserForgetPasswordForm } from '@/components/auth/forget-password-form';

export default function ForgetPasswordPage() {
  return (
    <AuthPageLayout>
      <UserForgetPasswordForm />
    </AuthPageLayout>
  );
}
