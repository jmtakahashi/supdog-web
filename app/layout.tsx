import type { Metadata } from "next";
import { Fuzzy_Bubbles } from "next/font/google";
import "./globals.css";

const fuzzyBubbles = Fuzzy_Bubbles({
  subsets: ["latin"],
  weight: ["400", "700"],
});

import Header from "./components/Header";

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
      <body className={`bg-blue-100 ${fuzzyBubbles.className}`}>
        <div
          id="container"
          className="min-h-screen max-w-lg flex flex-col m-auto bg-blue-300"
        >
          <AuthProvider>
            <Header />
            {children}
          </AuthProvider>
        </div>
      </body>
    </html>
  );
}
