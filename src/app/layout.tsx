import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "Pathly – AI Future Lab for Students",
  description: "Explore careers, learn future skills, and train with AI before choosing your path. A platform for students from Class 6–12.",
  keywords: ["career guidance", "AI tutor", "student learning", "skill assessment", "career simulation", "future skills"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
