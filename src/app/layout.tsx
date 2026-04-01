import type { Metadata, Viewport } from "next";
import "./globals.css";
import VoicePreloader from "@/components/VoicePreloader";

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#1B5E20',
};

export const metadata: Metadata = {
  title: "Arabic Learning Platform | تعلم العربية",
  description: "Learn Arabic from scratch with interactive lessons, pronunciation practice, and Islamic content with Hindi & English translations",
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Arabic Learning',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Noto+Naskh+Arabic:wght@400;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="apple-touch-icon" sizes="180x180" href="/icon-192.png" />
      </head>
      <body className="font-[Inter,sans-serif] antialiased overflow-x-hidden">
        <VoicePreloader />
        {children}
      </body>
    </html>
  );
}
