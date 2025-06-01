import { useAuthFormContext } from '@/contexts/auth-form.context';
import { AuthFormView } from '@/types';
import { cn } from '@/utils';

const header_values: {
  [key in AuthFormView]?: {
    title: string;
    description: string;
  };
} = {
  [AuthFormView.LOGIN]: {
    title: 'Sign in',
    description: 'Please enter your email address or phone number to login.',
  },
  [AuthFormView.REGISTER]: {
    title: 'Create an account',
    description: 'Welcome! Please fill in the details to get started.',
  },
  [AuthFormView.PASSWORD_RESET_EMAIL_VERIFY]: {
    title: 'Confirm your email',
    description:
      'Confirm your email address to reset your password, we will send you a code to this address.',
  },
  [AuthFormView.PHONE_VERIFY]: {
    title: 'Check your phone',
    description: 'We sent you a code to your phone number.',
  },
};
export const RenderAuthFormHeader = () => {
  const { activeView } = useAuthFormContext();
  if (!header_values[activeView]) return null;
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <h1 className="text-xl font-semibold">
        {header_values[activeView]?.title}
      </h1>
      <p className="text-balance text-sm text-muted-foreground">
        {header_values[activeView]?.description}
      </p>
    </div>
  );
};

interface AuthFormHeaderProps extends React.ComponentProps<'div'> {
  title: string;
  description: string;
}
export const AuthFormHeader = ({
  title,
  description,
  className,
  ...props
}: AuthFormHeaderProps) => {
  return (
    <div
      className={cn(
        `flex flex-col items-center gap-2 text-center mb-6`,
        className
      )}
      {...props}
    >
      <h1 className="text-xl font-semibold">{title}</h1>
      <p className="text-balance text-sm text-muted-foreground">
        {description}
      </p>
    </div>
  );
};
