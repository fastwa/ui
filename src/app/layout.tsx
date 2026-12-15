import type { Metadata } from "next";
import "./globals.css";
import "./docs.css";

import { InlineScript } from "@/docs/components/inline-script";
import { themeScript } from "@/docs/theme-script";

export const metadata: Metadata = {
  title: {
    default: "Fastwa UI",
    template: "%s · Fastwa UI",
  },
  description: "Messaging components for the shadcn registry: chat, calls, status, emoji and more.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
