import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UXPilot Lite - AI Powered UX Audit Tool",
  description: "Get professional UX insights for your website or app in seconds using Gemini AI.",
  keywords: ["UX Audit", "AI UX Analysis", "Web Design Audit", "User Experience", "UXPilot"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
