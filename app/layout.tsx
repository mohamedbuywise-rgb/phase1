import type { Metadata } from "next";
import { Inter, Tajawal, Lora } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { OfflineBanner } from "@/components/OfflineBanner";
import "./globals.css";

const latin = Inter({
  subsets: ["latin"],
  variable: "--font-latin",
  display: "swap",
});

const arabic = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-arabic",
  display: "swap",
});

const display = Lora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Deal Decision · قرار الصفقة",
  description: "AI-powered purchase & negotiation decision analyzer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // dir/lang are set on <html> at runtime by LanguageProvider once the
  // persisted locale is read from localStorage; "rtl"/"ar" here are just
  // the pre-hydration defaults matching Section 3's "default to Arabic".
  return (
    <html lang="ar" dir="rtl" className={`${latin.variable} ${arabic.variable} ${display.variable}`}>
      <body>
        <LanguageProvider>
          <OfflineBanner />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
