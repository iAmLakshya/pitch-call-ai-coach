import { VerificationAttemptResponse } from './verification-requests.interface';

export enum AuthFormView {
  LOGIN = 'login',
  REGISTER = 'register',
  PASSWORD_INPUT = 'email-password',
  PASSWORD_RESET_EMAIL_VERIFY = 'password-reset-email-verify',
  PASSWORD_RESET = 'password-reset',
  PHONE_VERIFY = 'phone-verify',
}

export interface IAuthFormContext {
  activeView: AuthFormView;
  state?: {
    email?: string;
    phone?: string;
    verificationRequest?: VerificationAttemptResponse;
  };
  setState?: (state: {
    email?: string;
    phone?: string;
    verificationRequest?: VerificationAttemptResponse;
  }) => void;
  setActiveView?: (view: AuthFormView) => void;
  isSubmitting: boolean;
  setIsSubmitting?: (isSubmitting: boolean) => void;
  createSession?: (cb?: () => any) => Promise<void>;
}
