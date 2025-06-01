import { AuthProvider } from '@/contexts/auth.context';
import { GlobalStyles } from '@/ui/global-styles';
import { Toaster } from '@/ui/sonner';
import { Noto_Sans } from 'next/font/google';
import Head from 'next/head';
import NextTopLoader from 'nextjs-toploader';

const font = Noto_Sans({
  subsets: ['latin'],
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});
export const metadata = {
  title: 'Pitchto.VC',
  description:
    'Pitch smarter with AI-powered investors. Join Pitchto.vc and get instant, insightful feedback on your pitch.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <html lang="en">
        <Head>
          <meta
            property="og:title"
            content="Submit Your Pitch – Get Smart, Actionable Feedback in Minutes"
          />
          <meta property="og:site_name" content="Pitchto.VC" />
          <meta property="og:url" content="https://pitchto.vc" />
          <meta
            property="og:description"
            content="Pitch smarter with AI-powered investors. Join Pitchto.vc and get instant, insightful feedback on your pitch."
          />
          <meta property="og:image" content="/assets/og_thumbnail.jpg" />
        </Head>
        <GlobalStyles />
        <body className={`scroll-smooth ${font.className}`}>
          <NextTopLoader />
          <Toaster closeButton richColors />
          {children}
        </body>
      </html>
    </AuthProvider>
  );
}
