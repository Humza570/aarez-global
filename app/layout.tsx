import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const title = "Aarez Global | Study Abroad, Immigration & Investment Migration";
const description =
  "Aarez Global provides international education, student visa, skilled immigration, business and investment migration guidance. Explore your options and request a consultation.";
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
    ...(siteUrl
      ? {
          url: siteUrl,
          images: [
            {
              url: "/images/hero.webp",
              width: 1536,
              height: 1024,
              alt: "International travellers in a contemporary airport",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    ...(siteUrl ? { images: ["/images/hero.webp"] } : {}),
  },
  icons: { icon: "/brand-crest.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Aarez Global",
    description,
    ...(siteUrl
      ? { url: siteUrl, logo: new URL("/brand-crest.png", siteUrl).toString() }
      : {}),
  };
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
