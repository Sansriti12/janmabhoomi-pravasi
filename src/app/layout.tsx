import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "જન્મભૂમિ પ્રવાસી | સૌરાષ્ટ્ર ટ્રસ્ટ (સ્થાપના 1939)",
    template: "%s | જન્મભૂમિ પ્રવાસી",
  },
  description:
    "જન્મભૂમિ પ્રવાસી - સૌરાષ્ટ્ર ટ્રસ્ટનું વિશ્વસનીય સાપ્તાહિક સમાચારપત્ર (સ્થાપના 1939). સાહિત્ય, સંસ્કૃતિ, મધુવન પૂર્તિ અને ઈ-પેપર.",
  icons: {
    icon: [
      { url: "/assets/logos/janmabhoomi-pravasi-circle-logo.png?v=pravasi1", type: "image/png", sizes: "512x512" },
      { url: "/favicon.png?v=pravasi1", type: "image/png", sizes: "64x64" },
      { url: "/favicon.ico?v=pravasi1", sizes: "any" },
    ],
    shortcut: "/assets/logos/janmabhoomi-pravasi-circle-logo.png?v=pravasi1",
    apple: "/apple-touch-icon.png?v=pravasi1",
  },
  manifest: "/site.webmanifest",
  alternates: {
    canonical: "./",
    languages: {
      en: "/en",
      gu: "/gu",
    },
  },
  openGraph: {
    type: "website",
    siteName: "જન્મભૂમિ પ્રવાસી",
    title: "જન્મભૂમિ પ્રવાસી | સાપ્તાહિક સમાચારપત્ર",
    description:
      "સૌરાષ્ટ્ર ટ્રસ્ટનું પ્રતિષ્ઠિત પારિવારિક સાપ્તાહિક (સ્થાપના 1939). વિશ્વસનીય પત્રકારત્વ, મધુવન પૂર્તિ અને ઈ-પેપર આવૃત્તિઓ.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "જન્મભૂમિ પ્રવાસી | સાપ્તાહિક સમાચારપત્ર",
    description:
      "સૌરાષ્ટ્ર ટ્રસ્ટનું પ્રતિષ્ઠિત પારિવારિક સાપ્તાહિક (સ્થાપના 1939). વિશ્વસનીય પત્રકારત્વ, મધુવન પૂર્તિ અને ઈ-પેપર આવૃત્તિઓ.",
    site: "@janmabhoomipravasi",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="gu" suppressHydrationWarning>
      <head>
        <meta name="google" content="notranslate" />
        <link rel="icon" type="image/png" sizes="512x512" href="/assets/logos/janmabhoomi-pravasi-circle-logo.png?v=pravasi1" />
        <link rel="shortcut icon" href="/assets/logos/janmabhoomi-pravasi-circle-logo.png?v=pravasi1" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=pravasi1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Gujarati:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#292725] antialiased overflow-x-hidden font-sans"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
