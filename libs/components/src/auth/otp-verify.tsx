import { VERIFICATION_REQUEST_DATA_KEY } from '@/constants';
import { useAuthFormContext } from '@/contexts/auth-form.context';
import {
  AuthFormView,
  VerificationAttempt,
  VerificationAttemptResponse,
  VerificationPurpose,
  VerificationRequestStatus,
} from '@/types';
import { Button } from '@/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/ui/form';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/ui/input-otp';
import { apiClient } from '@/utils/api-client';
import { zodResolver } from '@hookform/resolvers/zod';
import { Edit3Icon, Loader2Icon } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { AuthFormHeader } from './auth-form-header';

export const OtpSchema = z.object({
  inputType: z.literal('email'),
  code: z.string().min(6, { message: 'Please enter a valid OTP code' }),
});

type OtpFormData = z.infer<typeof OtpSchema>;

export const VerifyOtp = () => {
  const { setActiveView, setIsSubmitting, state, setState } =
    useAuthFormContext();
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setIsSubmitting?.(loading);
    return () => {
      setIsSubmitting?.(false);
    };
  }, [loading, setIsSubmitting]);

  const form = useForm({
    resolver: zodResolver(OtpSchema),
    defaultValues: { code: '' },
  });
  const codeValue = form.watch('code');

  const updateVerificationRequest = (data: VerificationAttemptResponse) => {
    setState?.({
      verificationRequest: data,
    });

    const params = new URLSearchParams(searchParams);
    //   object to base64
    const verificationRequestEncoded = Buffer.from(
      JSON.stringify(data)
    ).toString('base64');
    params.set(VERIFICATION_REQUEST_DATA_KEY, verificationRequestEncoded);
    const url = `${pathname}?${params.toString()}`;
    router.replace(url, { scroll: false });
  };

  const onSubmit = async (values: OtpFormData) => {
    try {
      setLoading(true);
      const response = await apiClient.post<
        VerificationAttempt,
        VerificationAttemptResponse
      >(`/verification-requests/${state?.verificationRequest?.id}/attempt`, {
        verificationCode: values?.code,
      });
      updateVerificationRequest(response.data);
      if (response?.data?.status === VerificationRequestStatus.VERIFIED) {
        toast.success('Code verified successfully.');
        if (response.data?.purpose === VerificationPurpose.RESET_PASSWORD)
          setActiveView?.(AuthFormView.PASSWORD_RESET);
        return;
      } else {
        if (response?.data?.error?.message) {
          form.setError(
            'code',
            { message: response?.data?.error?.message },
            { shouldFocus: true }
          );
        }
      }
    } catch (err: any) {
      console.error(err);
      toast.error(
        err?.message ||
          'OTP verification failed, something went wrong. Please try again later.'
      );
    } finally {
      setLoading(false);
    }
  };

  const onClickStartOver = () => {
    const params = new URLSearchParams(searchParams);
    params.delete(VERIFICATION_REQUEST_DATA_KEY, undefined);
    const url = `${pathname}?${params.toString()}`;
    router.replace(url, { scroll: false });
    setState?.({
      verificationRequest: undefined,
    });
  };

  useEffect(() => {
    if (codeValue?.length === 6) {
      onSubmit(form.getValues());
    }
  }, [codeValue]);

  if (
    state?.verificationRequest?.status === VerificationRequestStatus.EXPIRED
  ) {
    return <VerificationRequestExpired onClickStartOver={onClickStartOver} />;
  }
  return (
    <div>
      <div className="mb-6">
        <AuthFormHeader
          className="mb-2.5"
          title={`Check your ${state?.verificationRequest?.identifierType}`}
          description={`We've sent you a code to your ${state?.verificationRequest?.identifierType}. Verify code to proceed.`}
        />
        <span className="flex justify-center items-center gap-1.5 text-sm">
          {state?.verificationRequest?.identifier}
          <Button
            variant={'link'}
            onClick={onClickStartOver}
            className="!p-0 text-primary font-semibold"
          >
            <Edit3Icon /> Edit
          </Button>
        </span>
      </div>
      <Form {...form}>
        <form
          className="grid gap-6 mb-2.5 "
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormField
            control={form.control}
            name="code"
            render={({ field }) => (
              <FormItem>
                <FormControl className="text-center">
                  <InputOTP maxLength={6} {...field} disabled={loading}>
                    <InputOTPGroup>
                      <InputOTPSlot index={0} className="h-12 w-12" />
                    </InputOTPGroup>
                    <InputOTPGroup>
                      <InputOTPSlot index={1} className="h-12 w-12" />
                    </InputOTPGroup>
                    <InputOTPGroup>
                      <InputOTPSlot index={2} className="h-12 w-12" />
                    </InputOTPGroup>
                    <InputOTPGroup>
                      <InputOTPSlot index={3} className="h-12 w-12" />
                    </InputOTPGroup>
                    <InputOTPGroup>
                      <InputOTPSlot index={4} className="h-12 w-12" />
                    </InputOTPGroup>
                    <InputOTPGroup>
                      <InputOTPSlot index={5} className="h-12 w-12" />
                    </InputOTPGroup>
                  </InputOTP>
                </FormControl>

                <FormMessage className="text-center" />
              </FormItem>
            )}
          />
        </form>
        {loading ? (
          <p className="flex justify-center items-center gap-1.5 text-sm">
            <span>
              <Loader2Icon size={16} className="animate-spin" />
            </span>
            <span>Verifying ...</span>
          </p>
        ) : (
          <VerificationCodeResend
            updateVerificationRequest={updateVerificationRequest}
          />
        )}
      </Form>
    </div>
  );
};

interface VerificationCodeResendProps {
  updateVerificationRequest: (data: VerificationAttemptResponse) => any;
}
const VerificationCodeResend = ({
  updateVerificationRequest,
}: VerificationCodeResendProps) => {
  const { state } = useAuthFormContext();
  const [nextResendTime, setNextResendTime] = useState<number | null>();
  const [isResending, setIsResending] = useState<boolean>(false);

  const calculateAndSetNextResendTime = (nextResendAt?: Date) => {
    if (!nextResendAt) return 0;
    const diff = Math.round(
      (new Date(nextResendAt).getTime() - Date.now()) / 1000
    );
    setNextResendTime(Math.max(0, diff));
    return diff;
  };
  const onClickResend = async () => {
    try {
      if (isResending) return;
      setIsResending(true);
      const response = await apiClient.post<any, VerificationAttemptResponse>(
        `/verification-requests/${state?.verificationRequest?.id}/resend`,
        {}
      );
      toast.success('Verification code resent successfully.');
      calculateAndSetNextResendTime(response.data?.nextResendAt);
      updateVerificationRequest?.(response.data);
    } catch (err: any) {
      console.error(err);
      toast.error(
        err?.message ||
          'Error resending code. Something went wrong. Please try again later.'
      );
    } finally {
      setIsResending(false);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      if (state?.verificationRequest?.nextResendAt) {
        const diff = calculateAndSetNextResendTime(
          state?.verificationRequest?.nextResendAt
        );
        if (diff <= 0) clearInterval(timer);
      }
    }, 1000);
    return () => {
      clearInterval(timer);
    };
  }, [state?.verificationRequest?.nextResendAt]);
  if (typeof nextResendTime !== 'number') return null;
  return (
    <div className="text-center ">
      <p className="text-sm text-foreground flex items-center justify-center gap-1.5">
        Didn't Receive a code?{' '}
        {nextResendTime > 0 ? (
          <span className="text-blue-900 font-semibold">
            Resend code in {nextResendTime}s
          </span>
        ) : (
          <Button
            variant="link"
            className="!p-0 text-sm text-blue-900 font-semibold "
            loading={isResending}
            onClick={onClickResend}
          >
            {isResending ? 'Resending...' : 'Resend'}
          </Button>
        )}
      </p>
    </div>
  );
};

interface VerificationRequestExpiredProps {
  onClickStartOver: () => any;
}
const VerificationRequestExpired = ({
  onClickStartOver,
}: VerificationRequestExpiredProps) => {
  const { state } = useAuthFormContext();
  return (
    <div className="text-center">
      <p className="bg-red-50 p-5 text-red-600 mb-2.5 rounded-md">
        {state?.verificationRequest?.error?.message ||
          'Verification request expired, please start over.'}
      </p>
      <Button onClick={onClickStartOver}>Start Over</Button>
    </div>
  );
};
