import type { Metadata } from "next";
import { Space_Grotesk, Sora, Inter } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { Preloader } from "@/components/animations/Preloader";
import { ScrollProgress } from "@/components/navigation/ScrollProgress";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Digital & AI Solutions Company`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "GROMIGHTY",
    "Digital & AI Solutions",
    "Web Development",
    "Business Automation",
    "AI Agents",
    "AI Voice Agents",
    "Custom CRM",
    "Technical SEO",
    "B2B Lead Generation",
  ],
  openGraph: {
    title: `${SITE.name} — We Build What's Next`,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Digital & AI Solutions`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/gromighty-mark.png",
    apple: "/images/gromighty-mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    logo: `${SITE.url}/images/gromighty-mark.png`,
    email: SITE.contact.email,
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${sora.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-[#071A35] text-[#F5F8FF] antialiased selection:bg-[#36D6E7] selection:text-[#040F20]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>
          <Preloader />
          <div className="film-grain" aria-hidden="true" />
          <ScrollProgress />
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
