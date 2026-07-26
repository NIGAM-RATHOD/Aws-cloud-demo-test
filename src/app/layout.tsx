import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "CLF Console — AWS Cloud Practitioner Exam Simulator",
  description:
    "A mission-control style exam simulator for the AWS Certified Cloud Practitioner (CLF-C02).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-void text-text-primary" suppressHydrationWarning>
        {children}
        <Footer />
      </body>
    </html>
  );
}
