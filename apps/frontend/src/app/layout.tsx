import { AuthProvider } from '@/contexts/auth.context';
import { GlobalStyles } from '@/ui/global-styles';
import { Toaster } from '@/ui/sonner';
// import { Inter } from 'next/font/google';
import Head from 'next/head';
import NextTopLoader from 'nextjs-toploader';

import localFont from 'next/font/local';

// Define the Euclid Circular A font family
const font = localFont({
  src: [
    {
      path: '../../public/assets/fonts/Euclid Circular A Light.ttf',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../../public/assets/fonts/Euclid Circular A Light Italic.ttf',
      weight: '300',
      style: 'italic',
    },
    {
      path: '../../public/assets/fonts/Euclid Circular A Regular.ttf',
      weight: '400', // or 'normal'
      style: 'normal',
    },
    {
      path: '../../public/assets/fonts/Euclid Circular A Italic.ttf',
      weight: '400', // or 'normal'
      style: 'italic',
    },
    {
      path: '../../public/assets/fonts/Euclid Circular A Medium.ttf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/assets/fonts/Euclid Circular A Medium Italic.ttf',
      weight: '500',
      style: 'italic',
    },
    {
      path: '../../public/assets/fonts/Euclid Circular A SemiBold.ttf',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../public/assets/fonts/Euclid Circular A SemiBold Italic.ttf',
      weight: '600',
      style: 'italic',
    },
    {
      path: '../../public/assets/fonts/Euclid Circular A Bold.ttf',
      weight: '700', // or 'bold'
      style: 'normal',
    },
    {
      path: '../../public/assets/fonts/Euclid Circular A Bold Italic.ttf',
      weight: '700', // or 'bold'
      style: 'italic',
    },
  ],
  variable: '--font-euclid-circular-a', // Optional: for CSS variable usage
  display: 'swap', // Optional: controls font display strategy
});

// const font = Inter({
//   subsets: ['latin'],
//   display: 'swap',
//   fallback: ['system-ui', 'sans-serif'],
// });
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
