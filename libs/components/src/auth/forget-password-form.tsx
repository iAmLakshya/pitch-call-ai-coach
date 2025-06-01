import {
  AuthFormProvider,
  useAuthFormContext,
} from '@/contexts/auth-form.context';
import { AuthFormView } from '@/types';
import { AuthLegalFooter } from '@/ui/auth-legal-footer';
import { cn } from '@/utils';
import { RequestEmailVerification } from './request-email-verification';
import { ResetPassword } from './reset-password';

export const UserForgetPasswordForm = ({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) => {
  return (
    <AuthFormProvider defaultView={AuthFormView.PASSWORD_RESET_EMAIL_VERIFY}>
      <div className={cn('flex flex-col gap-6', className)} {...props}>
        <RenderPasswordRecoveryView />
        <div className="text-center text-sm">
          <a href="/login?skipIntro=1" className="underline underline-offset-4">
            Go back to login
          </a>
        </div>
        <AuthLegalFooter />
      </div>
    </AuthFormProvider>
  );
};

const RenderPasswordRecoveryView = () => {
  const { activeView } = useAuthFormContext();

  if (activeView === AuthFormView.PASSWORD_RESET_EMAIL_VERIFY) {
    return <RequestEmailVerification />;
  }

  if (activeView === AuthFormView.PASSWORD_RESET) {
    return <ResetPassword />;
  }

  return null;
};
