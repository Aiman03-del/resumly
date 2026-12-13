import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SplashScreen } from "@/components/splash-screen";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "@/components/ui/sonner";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site-config";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} - AI Resume Builder`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["resume builder", "ATS-friendly resume", "AI resume", "CV builder", "resume templates", "cover letter"],
  authors: [{ name: "Aiman Uddin Siam", url: "https://github.com/Aiman03-del" }],
  creator: "Aiman Uddin Siam",
  category: "productivity",
  alternates: { canonical: "/" },
  icons: { icon: "/Resumly.png", apple: "/Resumly.png" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} - AI Resume Builder`,
    description: SITE_DESCRIPTION,
    images: [{ url: "/Resumly.png", width: 500, height: 500, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} - AI Resume Builder`,
    description: SITE_DESCRIPTION,
    images: ["/Resumly.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: SITE_NAME,
              url: SITE_URL,
              description: SITE_DESCRIPTION,
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              author: { "@type": "Person", name: "Aiman Uddin Siam", url: "https://github.com/Aiman03-del" },
            }),
          }}
        />
        <SplashScreen />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}