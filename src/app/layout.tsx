import { type Metadata } from 'next';
import '@/styles/globalReset.css';
import '@/styles/global.css';
import { Inter } from 'next/font/google';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'BroadcastChannel() Practice on NextJS',
  description: '',
  icons: {
    icon: '/assets/favicon.png'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className={cn(inter.className, 'font-sans', inter.variable, 'dark')}
    >
      <body>{children}</body>
    </html>
  );
}
