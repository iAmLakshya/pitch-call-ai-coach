import { VERIFICATION_REQUEST_DATA_KEY } from '@/constants';
import { useAuthFormContext } from '@/contexts/auth-form.context';
import {
  IdentifierType,
  VerificationAttemptResponse,
  VerificationPurpose,
  VerificationRequest,
} from '@/types';
import { Button } from '@/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/ui/form';
import { Input } from '@/ui/input';
import { apiClient } from '@/utils/api-client';
import { zodResolver } from '@hookform/resolvers/zod';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { AuthFormHeader } from './auth-form-header';
import { VerifyOtp } from './otp-verify';
export const RequestEmailVerification = () => {
  const { setState, state } = useAuthFormContext();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const verificationRequestEncoded = searchParams.get(
    VERIFICATION_REQUEST_DATA_KEY
  );

  useEffect(() => {
    if (verificationRequestEncoded) {
      console.log(Buffer.from(verificationRequestEncoded, 'base64').toString());
      setState?.({
        verificationRequest: JSON.parse(
          Buffer.from(verificationRequestEncoded, 'base64').toString()
        ) as VerificationAttemptResponse,
      });
      setLoading(false);
    }
  }, [verificationRequestEncoded]);

  if (verificationRequestEncoded) {
    if (loading || !state?.verificationRequest) {
      return <VerificationRequestLoader />;
    }
    return <VerifyOtp />;
  }
  return <EmailConfirmationForm />;
};

const VerificationRequestLoader = () => {
  return (
    <>
      <AuthFormHeader
        title="Loading"
        description={'Please wait...'}
        className="mb-0"
      />
      <div className="flex gap-2 animate-pulse">
        <div className="size-16 rounded-md bg-gray-50"></div>
        <div className="size-16 rounded-md bg-gray-50"></div>
        <div className="size-16 rounded-md bg-gray-50"></div>
        <div className="size-16 rounded-md bg-gray-50"></div>
        <div className="size-16 rounded-md bg-gray-50"></div>
        <div className="size-16 rounded-md bg-gray-50"></div>
      </div>
    </>
  );
};

const EmailConfirmationSchema = z.object({
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
});
const EmailConfirmationForm = () => {
  const { setState } = useAuthFormContext();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryEmail = searchParams.get('email');

  const form = useForm({
    resolver: zodResolver(EmailConfirmationSchema),
    defaultValues: {
      email: queryEmail || '',
    },
  });

  const onSubmit = async (data: z.infer<typeof EmailConfirmationSchema>) => {
    try {
      setLoading(true);
      const response = await apiClient.post<
        VerificationRequest,
        VerificationAttemptResponse
      >(
        `/verification-requests`,
        {
          identifier: data.email,
          identifierType: IdentifierType.EMAIL,
          purpose: VerificationPurpose.RESET_PASSWORD,
        },
        { requiresAuth: false }
      );

      setState?.({
        verificationRequest: response.data,
      });

      const params = new URLSearchParams(searchParams);
      //   object to base64
      const verificationRequestEncoded = Buffer.from(
        JSON.stringify(response.data)
      ).toString('base64');
      params.set(VERIFICATION_REQUEST_DATA_KEY, verificationRequestEncoded);
      const url = `${pathname}?${params.toString()}`;
      router.replace(url, { scroll: false });

      toast.success(`Verification code sent to ${response.data?.identifier}`);
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <AuthFormHeader
        title="Confirm Email"
        description="Confirm your email address to reset your password, we will send you a code to this address."
      />
      <Form {...form}>
        <form className="grid gap-5" onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="grid gap-2">
                <FormLabel htmlFor="email">Email</FormLabel>
                <FormControl>
                  <Input
                    id="email"
                    placeholder="mail@example.com"
                    type="email"
                    {...field}
                    disabled={loading}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Submit Button */}
          <Button type="submit" className="w-full" loading={loading}>
            {loading ? 'Confirming ...' : 'Confirm'}
          </Button>
        </form>
      </Form>
    </>
  );
};
