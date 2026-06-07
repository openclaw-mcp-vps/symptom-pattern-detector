import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Symptom Pattern Detector – Spot Health Patterns in Your Daily Logs",
  description: "Track daily symptoms, identify patterns with weather, diet, and activities. Generate doctor-ready reports with correlation insights."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c70d01cf-c773-4459-acc9-04c0c83b4331"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
