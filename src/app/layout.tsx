import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fastwa UI",
  description: "WhatsApp-style components for the shadcn registry",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
