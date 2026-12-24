import type { Metadata } from "next";
import "@fontsource/marcellus";
import "./globals.css";
import { contact } from "./contact";
import FloatingActions from "../components/FloatingActions";
import PageTransitions from "../components/PageTransitions";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const shareUrl = siteUrl || "https://beta.aarezglobal.com";
const shareImage = {
  url: new URL("/aarez-share.jpg", shareUrl).href,
  width: 1200,
  height: 630,
  alt: "Aarez Global — Your Future. Without Borders.",
};
const title = "Aarez Global | Business, Investment & Immigration Consultants";
const description =
  "Business migration, investment migration, skilled immigration and study abroad consultancy from Aarez Global. Book a personalised consultation.";
export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: title, template: "%s | Aarez Global" },
  description,
  applicationName: "Aarez Global",
  alternates: siteUrl ? { canonical: "/" } : undefined,
  robots: { index: Boolean(siteUrl), follow: Boolean(siteUrl) },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Aarez Global",
    locale: "en_GB",
    url: shareUrl,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage],
  },
  icons: { icon: "/aarez-icon.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Aarez Global",
    description,
    url: shareUrl,
    logo: new URL("/aarez-logo.png", shareUrl).href,
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Aarez Global",
    ...(siteUrl ? { url: siteUrl } : {}),
  };
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
        <PageTransitions />
        <FloatingActions />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organization, website]).replace(
              /</g,
              "\\u003c",
            ),
          }}
        />
      </body>
    </html>
  );
}
