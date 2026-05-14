import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Feature Adoption Tracker — Track which features drive customer retention",
  description: "Connect to Mixpanel, Amplitude, and Google Analytics to correlate feature usage with subscription renewals. Built for product managers and SaaS founders."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a58dcb94-a182-4b64-b85d-40cf3b3538b7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
