import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sunil Gundala | The Motherboard",
  description:
    "Full Stack Developer, Ethical Hacker, Hardware Hacker -an interactive 3D circuit board portfolio",
  keywords: [
    "Sunil Gundala",
    "Full Stack Developer",
    "Ethical Hacker",
    "Hardware Hacker",
    "Portfolio",
    "Java",
    "React",
    "AWS",
  ],
  authors: [{ name: "Sunil Gundala" }],
  openGraph: {
    title: "Sunil Gundala | The Motherboard",
    description:
      "Explore an interactive 3D circuit board portfolio -Full Stack Developer, Ethical Hacker, Hardware Hacker",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <div className="scanline-overlay" />
        {children}
      </body>
    </html>
  );
}
