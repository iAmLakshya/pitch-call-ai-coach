import { AuthProvider } from '@/contexts/auth.context';
import { GlobalStyles } from '@/ui/global-styles';
import { Toaster } from '@/ui/sonner';
import { Noto_Sans } from 'next/font/google';

const font = Noto_Sans({
  subsets: ['latin'],
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});
export const metadata = {
  title: 'PitchtoVC',
  description: 'Lorem ipsum',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <html lang="en">
        <GlobalStyles />
        <body className={`scroll-smooth ${font.className}`}>
          <Toaster closeButton richColors />
          {children}
        </body>
      </html>
    </AuthProvider>
  );
}
