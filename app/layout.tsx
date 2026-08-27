import type { Metadata } from "next";
import { Inter, Orbitron, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const orbitron = Orbitron({ 
  subsets: ["latin"],
  variable: "--font-orbitron",
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Ankur Singh | Senior React Native Developer",
  description: "Portfolio of Ankur Singh - Senior Software Engineer specializing in React Native, Mobile Development, and AI Integration",
  keywords: ["React Native", "Mobile Developer", "Software Engineer", "TypeScript", "AI"],
  authors: [{ name: "Ankur Singh" }],
  openGraph: {
    title: "Ankur Singh | Senior React Native Developer",
    description: "Senior Software Engineer specializing in React Native and Mobile Development",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${orbitron.variable} ${jetbrainsMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
