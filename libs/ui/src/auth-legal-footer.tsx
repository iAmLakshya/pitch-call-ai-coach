import Link from 'next/link';

export const AuthLegalFooter = () => {
  return (
    <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-primary  ">
      By continuing, you agree to our{' '}
      <Link
        href="https://www.pitchto.vc/terms-and-conditions"
        target={'_blank'}
      >
        Terms of Service
      </Link>{' '}
      and{' '}
      <Link href={'https://www.pitchto.vc/privacy-policy'} target={'_blank'}>
        Privacy Policy
      </Link>
      .
    </div>
  );
};
