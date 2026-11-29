import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'sonner';
import { LanguageProvider } from '@/lib/i18n/language-context';
import { SupportedLanguage } from '@/lib/i18n/translations';

export const metadata: Metadata = {
  title: 'KaushalTrace — Your Work Speaks. Your Skills Become Visible.',
  description: 'AI-powered, voice-first skill documentation and verification platform for tradespeople starting with carpentry.',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const rawLang = cookieStore.get('kt_lang')?.value;
  const validLangs: SupportedLanguage[] = ['gu', 'hi', 'en', 'mr', 'bn'];
  const hasCookie = Boolean(rawLang && validLangs.includes(rawLang as SupportedLanguage));
  const initialLanguage = (hasCookie ? rawLang : 'en') as SupportedLanguage;

  return (
    <html lang={initialLanguage} className="scroll-smooth" suppressHydrationWarning>
      <body className="min-h-screen bg-[#F8F1E7] text-[#172D20] antialiased selection:bg-[#CDE447] selection:text-[#103B24]" suppressHydrationWarning>
        <LanguageProvider initialLanguage={initialLanguage} initialHasSelected={hasCookie}>
          {children}
          <Toaster position="top-right" richColors />
        </LanguageProvider>
      </body>
    </html>
  );
}
