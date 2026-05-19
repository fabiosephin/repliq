import type { Metadata } from "next";
import { GeistSans } from 'geist/font/sans';
import { Space_Mono } from 'next/font/google';
import "./globals.css";

const spaceMono = Space_Mono({
  subsets: ['latin'],
  variable: '--font-space-mono',
  weight: ['400'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Repliq — Never miss a customer again",
  description: "Repliq handles routine WhatsApp conversations automatically — so your business stays responsive even when you're busy.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${spaceMono.variable}`}>
      <body style={{ margin: 0, padding: 0, background: '#000' }}>
        {children}
      </body>
    </html>
  );
}
