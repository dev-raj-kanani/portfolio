import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: "Raj Kanani | Software Engineer",
  description:
    "Results-driven Software Engineer with 4+ years of experience building scalable backend systems. Expert in Python, Django, FastAPI, Celery, Redis, PostgreSQL, and enterprise-grade industrial applications.",
  keywords: [
    "Raj Kanani",
    "Software Engineer",
    "Python Developer",
    "Django",
    "FastAPI",
    "Backend Engineer",
    "Full Stack Developer",
    "REST API",
    "Celery",
    "Redis",
    "PostgreSQL",
  ],
  authors: [{ name: "Raj Kanani" }],
  openGraph: {
    title: "Raj Kanani | Software Engineer",
    description:
      "Results-driven Software Engineer specializing in Python, Django, FastAPI, and enterprise backend systems.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Raj Kanani | Software Engineer",
    description:
      "Results-driven Software Engineer specializing in Python, Django, FastAPI, and enterprise backend systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrains.variable} font-sans antialiased`}>
        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
