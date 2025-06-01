import { VERIFICATION_REQUEST_DATA_KEY } from '@/constants';
import { useAuthFormContext } from '@/contexts/auth-form.context';
import {
  SuccessfulAuthenticationResponse,
  UserPasswordResetRequest,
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
import { PasswordInput } from '@/ui/password-input';
import { apiClient } from '@/utils/api-client';
import { getFirebaseClientAuth } from '@/utils/firebase/client';
import { zodResolver } from '@hookform/resolvers/zod';
import { signInWithCustomToken } from 'firebase/auth';
import { useSearchParams } from 'next/navigation';
import { useCallback, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { AuthFormHeader } from './auth-form-header';
const NewPasswordSchema = z
  .object({
    password: z
      .string()
      .min(1, {
        // Zod requires at least min(1) for non-empty check
        message: 'Password is required.', // Or use min(8, ...) for length check
      })
      .min(8, {
        message: 'Password must be at least 8 characters long.',
      }),
    passwordConfirmation: z.string().min(1, {
      // Zod requires at least min(1) for non-empty check
      message: 'Password confirmation is required.', // Or use min(8,...) for length check
    }),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: 'Passwords do not match',
    path: ['passwordConfirmation'],
  });

export const ResetPassword = () => {
  const { createSession } = useAuthFormContext();
  const auth = useCallback(() => getFirebaseClientAuth(), []);

  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const verificationRequestEncoded = searchParams.get(
    VERIFICATION_REQUEST_DATA_KEY
  );
  const verificationRequestId = useMemo(() => {
    if (verificationRequestEncoded) {
      return JSON.parse(
        Buffer.from(verificationRequestEncoded, 'base64').toString()
      ).id;
    }
    return null;
  }, [verificationRequestEncoded]);

  const form = useForm({
    resolver: zodResolver(NewPasswordSchema),
    defaultValues: {
      password: '',
      passwordConfirmation: '',
    },
  });

  const onSubmit = async (data: z.infer<typeof NewPasswordSchema>) => {
    try {
      setLoading(true);
      console.log('verificationRequestId', verificationRequestId, 'data', data);
      const response = await apiClient.post<
        UserPasswordResetRequest,
        SuccessfulAuthenticationResponse
      >('/auth/reset-password', {
        password: data.password,
        verificationRequestId: verificationRequestId,
      });
      await signInWithCustomToken(auth(), response.data?.customToken);
      toast.success(`Password successfully reset`);
      const loaderNotification = toast.loading('Logging you in ...');
      await createSession?.(() => toast.dismiss(loaderNotification));
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || 'There was an issue resetting your password');
      setLoading(false);
    }
  };
  return (
    <>
      <AuthFormHeader
        title="Password Reset"
        description="Enter your new password"
      />
      <Form {...form}>
        <form className="grid gap-5" onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="grid gap-2">
                <FormLabel htmlFor="password">New Password</FormLabel>
                <FormControl>
                  <PasswordInput
                    id="password"
                    type="password"
                    placeholder="Your new password"
                    field={field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="passwordConfirmation"
            render={({ field }) => (
              <FormItem className="grid gap-2">
                <FormLabel htmlFor="passwordConfirmation">
                  Confirm New Password
                </FormLabel>
                <FormControl>
                  <PasswordInput
                    id="passwordConfirmation"
                    type="password"
                    placeholder="Confirm your new password"
                    field={field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Submit Button */}
          <Button type="submit" className="w-full" loading={loading}>
            {loading ? 'Submitting ...' : 'Submit'}
          </Button>
        </form>
      </Form>
    </>
  );
};
