import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rankersplatform.in"),
  alternates: {
    canonical: "/",
  },
  title: "Ranker's Platform — JEE, NEET & Foundation Online Coaching | rankersplatform.in",
  description:
    "India's focused learning platform combining Kota-grade test series, top IIT/AIIMS faculty, live & recorded lectures, DPPs, and affordable batches for JEE, NEET, Foundation & Boards.",
  openGraph: {
    title: "Ranker's Platform — JEE, NEET & Foundation Online Coaching",
    description:
      "Kota-level rigor meets affordable online learning for IIT JEE, NEET UG, Foundation & Boards.",
    url: "https://www.rankersplatform.in",
    siteName: "Ranker's Platform",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="min-h-screen bg-white text-slate-900 antialiased"
        style={{ fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
