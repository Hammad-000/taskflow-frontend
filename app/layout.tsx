import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/ui/theme-provider";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
           <ThemeProvider attribute="class" defaultTheme="dark">
      {children}
    </ThemeProvider>
      </body>
    </html>
  );
}