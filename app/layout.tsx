import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'sonner';
import { LanguageProvider } from '@/lib/i18n/language-context';

export const metadata: Metadata = {
  title: 'KaushalTrace — Your Work Speaks. Your Skills Become Visible.',
  description: 'AI-powered, voice-first skill documentation and verification platform for tradespeople starting with carpentry.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="min-h-screen bg-[#F8F1E7] text-[#172D20] antialiased selection:bg-[#CDE447] selection:text-[#103B24]" suppressHydrationWarning>
        <LanguageProvider>
          {children}
          <Toaster position="top-right" richColors />
        </LanguageProvider>
      </body>
    </html>
  );
}
