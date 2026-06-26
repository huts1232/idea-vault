import type { Metadata } from "next";
import { IdeasProvider } from "@/components/ideas-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "idea-vault",
  description: "Mobiele ideeën-inbox voor snelle concepten.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <IdeasProvider>{children}</IdeasProvider>
      </body>
    </html>
  );
}
