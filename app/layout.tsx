import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PR Review Time Tracker — Track & Optimize Code Review Response Times",
  description: "Monitor GitHub PR review times across your team and get smart reviewer assignments to eliminate bottlenecks. Built for engineering teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f1791e96-025a-416b-be1d-88d8a0277696"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
