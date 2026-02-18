import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "StackCard — Shareable Tech Stack Cards",
  description: "Generate beautiful, shareable tech stack cards for developers. Show off your toolbox.",
  openGraph: {
    title: "StackCard — Shareable Tech Stack Cards",
    description: "Generate beautiful, shareable tech stack cards for developers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
