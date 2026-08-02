import type { Metadata } from "next";
import { JetBrains_Mono, Archivo } from "next/font/google";
import "./globals.css";

// Three font files total: mono Regular + Bold, body Regular.
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-jetbrains",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aeto.ai"),
  title: "Aeto — proposals that win projects and kill scope creep",
  description:
    "An AI proposal generator for freelance developers. Paste the client's brief; get phased scope, tech stack, estimates, payment schedule and terms. Minutes, not evenings.",
  // Inline SVG data URI, so the page still ships zero image files.
  icons: {
    icon: `data:image/svg+xml,${encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#FBFBF8"/><text x="16" y="24" font-family="monospace" font-size="24" font-weight="700" text-anchor="middle" fill="#12140F">a</text></svg>',
    )}`,
  },
  openGraph: {
    title: "Aeto — win the project before you write a line of code",
    description:
      "Developer-grade proposals in minutes: phased scope, stack, estimates, payment schedule, revision limits, IP terms.",
    url: "https://aeto.ai",
    siteName: "Aeto",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jetbrains.variable} ${archivo.variable}`}>
      <body>
        {children}
        {/* data-analytics: analytics script tag goes here */}
      </body>
    </html>
  );
}
