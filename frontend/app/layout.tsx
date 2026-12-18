import type { Metadata } from "next";
import "./globals.css";
import AppProviders from "@/component/common/shared/AppProviders";
import ConditionalLayout from "@/component/hiddencomponent/hiddencomnent";

export const metadata: Metadata = {
  title: "MediCare | Doctor appointments",
  description: "Find a doctor and book a time that works for you.",
};

const themeScript = `try { const theme = localStorage.getItem('theme'); if (theme === 'dark' || (!theme && matchMedia('(prefers-color-scheme: dark)').matches)) document.documentElement.classList.add('dark'); } catch {}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <AppProviders>
          <ConditionalLayout>{children}</ConditionalLayout>
        </AppProviders>
      </body>
    </html>
  );
}
