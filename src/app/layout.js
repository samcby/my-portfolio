import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/context/ThemeContext";
import { Manrope, Newsreader } from "next/font/google";

const bodyFont = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

const headingFont = Newsreader({
  axes: ["opsz"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NEXT_PUBLIC_VERCEL_URL
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
    : "http://localhost:3000");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sam Chen | IC Design and EDA Portfolio",
    template: "%s | Sam Chen",
  },
  description:
    "Portfolio of Sam Chen, an IC design and EDA-focused engineer building research-driven hardware, analog/mixed-signal, and computer architecture projects.",
  keywords: [
    "Sam Chen",
    "portfolio",
    "IC design",
    "EDA",
    "hardware acceleration",
    "computer architecture",
    "UCLA",
    "microelectronics",
  ],
  openGraph: {
    title: "Sam Chen | IC Design and EDA Portfolio",
    description:
      "Research, projects, and contact information for Sam Chen's portfolio.",
    url: "/",
    siteName: "Sam Chen Portfolio",
    images: [
      {
        url: "/images/Sam_logo_vaporwave.png",
        width: 512,
        height: 512,
        alt: "Sam Chen portfolio logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sam Chen | IC Design and EDA Portfolio",
    description:
      "Explore Sam Chen's IC design, EDA, and hardware acceleration portfolio.",
    images: ["/images/Sam_logo_vaporwave.png"],
  },
  alternates: {
    canonical: "/",
  },
};

const themeScript = `
  try {
    const manual = localStorage.getItem("userThemeChoice") === "true";
    const dark = manual ? localStorage.getItem("theme") === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.add(dark ? "dark" : "light");
  } catch {}
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script id="theme-init" dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        suppressHydrationWarning
        className={`${bodyFont.variable} ${headingFont.variable}`}
      >
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <a className="skip-link" href="#main-content">
              Skip to main content
            </a>
            <Navbar />
            <main id="main-content" className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
