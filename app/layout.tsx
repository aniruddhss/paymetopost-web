import type { Metadata } from "next";
import { Geist_Mono, Instrument_Sans, Space_Grotesk, Oswald } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "./components/SmoothScrollProvider";

const oswald = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Resolve the canonical site URL — falls back to the live Vercel deployment
// so OG previews (e.g. graph.png) render correctly when the link is shared.
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
  "https://projectx-sorateq.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Paymetopost | Paid Social Briefs For Creators",
  description:
    "Join the Paymetopost paid beta to complete TikTok and Instagram briefs, submit proof, and earn from verified engagement.",
  openGraph: {
    title: "Paymetopost | Paid Social Briefs For Creators",
    description:
      "Join the Paymetopost paid beta to complete TikTok and Instagram briefs, submit proof, and earn from verified engagement.",
    url: SITE_URL,
    siteName: "Paymetopost",
    images: [
      {
        url: `${SITE_URL}/graph.jpg`,
        width: 1200,
        height: 764,
        alt: "Paymetopost Overview",
        type: "image/jpeg",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paymetopost | Paid Social Briefs For Creators",
    description:
      "Join the Paymetopost paid beta to complete TikTok and Instagram briefs, submit proof, and earn from verified engagement.",
    images: [`${SITE_URL}/graph.jpg`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${spaceGrotesk.variable} ${geistMono.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
