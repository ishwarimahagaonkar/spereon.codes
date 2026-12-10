import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SplashScreenLoader } from "@/components/splash-screen-loader";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://spereon.codes"),
  title: {
    default: "Digital marketing for growing businesses | Spereon",
    template: "%s | Spereon",
  },
  description:
    "Spereon plans, creates and runs digital marketing: social media, reels, paid ads, local SEO and content, plus specialist marketing for banquet and wedding venues.",
  keywords: [
    "digital marketing agency Pune",
    "social media marketing",
    "performance marketing",
    "local SEO",
    "Google Business Profile optimisation",
    "banquet hall marketing",
    "wedding venue marketing",
    "HRMS software",
  ],
  openGraph: {
    type: "website",
    siteName: "Spereon",
    title: "Digital marketing for growing businesses | Spereon",
    description:
      "Social media, reels, paid ads, local SEO and content that bring you more enquiries, plus specialist marketing for banquet and wedding venues.",
    url: "https://spereon.codes",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital marketing for growing businesses | Spereon",
    description:
      "Social media, reels, paid ads, local SEO and content that bring you more enquiries, plus specialist marketing for banquet and wedding venues.",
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
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${poppins.variable} h-full antialiased`}
    >
      <body className="splash-pending flex min-h-full flex-col">
        <a href="#main" className="skip-link button-sm">
          Skip to content
        </a>
        <noscript>
          <style>{`body.splash-pending{background:inherit;overflow:auto}body.splash-pending .site-content,.site-content{visibility:visible!important;opacity:1!important;transform:none!important;pointer-events:auto!important}`}</style>
        </noscript>
        <ThemeProvider>
          <SplashScreenLoader>
            <Navbar />
            <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
              {children}
            </main>
            <Footer />
          </SplashScreenLoader>
        </ThemeProvider>
      </body>
    </html>
  );
}
