import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Nexus - Build Better Products Together',
  description:
    'The all-in-one platform for modern teams. Collaborate, manage projects, and ship faster with tools designed for the way you work.',
  keywords: ['SaaS', 'collaboration', 'project management', 'team productivity'],
  authors: [{ name: 'Nexus Team' }],
  openGraph: {
    title: 'Nexus - Build Better Products Together',
    description:
      'The all-in-one platform for modern teams. Collaborate, manage projects, and ship faster.',
    type: 'website',
    images: [
      {
        url: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexus - Build Better Products Together',
    description:
      'The all-in-one platform for modern teams. Collaborate, manage projects, and ship faster.',
    images: [
      'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
