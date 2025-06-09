'use client';
import {
  AuthFormProvider,
  useAuthFormContext,
} from '@/contexts/auth-form.context';
import { AuthFormView } from '@/types';
import { AuthLegalFooter } from '@/ui/auth-legal-footer';
import { DividerWithLabel } from '@/ui/divider';
import { cn } from '@/utils';
import { RenderAuthFormHeader } from './auth-form-header';
import { ContinueWithGoogle } from './continue-with-google';
import { LoginWithEmailPassword } from './login-email-password';
import { LoginWithEmailOrPhoneNumber } from './login-email-phone';
import { VerifyOtp } from './otp-verify';
import { UserRegistrationForm } from './user-registration-form';

export const UserAuthForm = ({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) => {
  return (
    <AuthFormProvider>
      <div className={cn('flex flex-col gap-6', className)} {...props}>
        <RenderAuthFormHeader />
        <RenderAuthView />
        <AuthLegalFooter />
      </div>
    </AuthFormProvider>
  );
};

const RenderAuthView = () => {
  const { activeView } = useAuthFormContext();

  if (activeView === AuthFormView.LOGIN) {
    return (
      <div className="grid gap-6">
        <div className="flex flex-col gap-4">
          {/* <ContinueWithLinkedIn /> */}
          {/* <ContinueWithGoogle /> */}
        </div>
        {/* <DividerWithLabel label="Or" /> */}
        <LoginWithEmailOrPhoneNumber />
      </div>
    );
  }
  if (activeView === AuthFormView.REGISTER) {
    return (
      <div className="grid gap-6">
        <div className="flex flex-col gap-4">
          {/* <ContinueWithLinkedIn /> */}
          {/* <ContinueWithGoogle /> */}
        </div>
        {/* <DividerWithLabel label="Or" /> */}
        <UserRegistrationForm />
      </div>
    );
  }

  if (activeView === AuthFormView.PASSWORD_INPUT) {
    return (
      <div className="grid gap-6">
        <div className="flex flex-col gap-4">
          {/* <ContinueWithLinkedIn /> */}
          {/* <ContinueWithGoogle /> */}
        </div>
        {/* <DividerWithLabel label="Or" /> */}
        <LoginWithEmailPassword />
      </div>
    );
  }

  if (activeView === AuthFormView.PHONE_VERIFY) {
    return <VerifyOtp />;
  }

  return null;
};
