import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// context
import AuthProvider from "./auth-provider";

export const metadata: Metadata = {
  title: {
    default: "SupDog",
    template: "%s | SupDog",
  },
  description: "SupDog",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
