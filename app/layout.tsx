import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'sonner';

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
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
