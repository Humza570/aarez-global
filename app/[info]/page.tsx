import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronDown, Handshake } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Swoosh from "../../components/Swoosh";
import { infoPages, loremIntro, loremBody, policySections, resourceCards } from "../info-content";
import { policyLinks, resourceLinks } from "../info-links";

type Props = { params: Promise<{ info: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return infoPages.map(({ slug }) => ({ info: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { info } = await params;
  const page = infoPages.find(({ slug }) => slug === info);
  if (!page) return {};
  return {
    title: page.label,
    description: page.description,
    alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: `/${page.slug}` } : undefined,
    robots: { index: false },
  };
}

export default async function InformationPage({ params }: Props) {
  const { info } = await params;
  const page = infoPages.find(({ slug }) => slug === info);
  if (!page) notFound();

  const policy = policyLinks.find(({ slug }) => slug === info);
  const related = policy ? policyLinks : resourceLinks;
  const sections = policy ? policySections[policy.slug] : undefined;

  return (
    <>
      <Header />
      <main id="main-content" className="service-directory information-page">
        <section className="service-masthead info-masthead">
          <div className="container service-masthead-grid">
            <div>
              <nav className="service-breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link><span aria-hidden="true">/</span>
                <span aria-current="page">{page.label}</span>
              </nav>
              <h1>{page.label}</h1>
              <p>{loremIntro}</p>
            </div>
            <div className="service-masthead-photo info-masthead-photo">
              <Image src={policy ? "/images/business.webp" : "/images/about.webp"} alt="" fill sizes="(max-width: 800px) 92vw, 42vw" unoptimized preload />
            </div>
          </div>
        </section>

        <section className="service-directory-section info-body" aria-label={page.label}>
          <Swoosh from="night" />
          <div className="container info-layout">
            <div className="info-copy">
              {!policy && <p className="info-review-note">Sample content for layout preview.</p>}
              {(info === "blogs" || info === "news-and-updates") && (
                <>
                  <h2>{info === "blogs" ? "Latest articles" : "Latest updates"}</h2>
                  <div className="info-guide-list info-resource-grid">
                    {resourceCards[info].map(({ title, category, image }) => (
                      <article className="info-update info-resource-card" key={title}>
                        <div className="info-card-photo">
                          <Image src={image} alt="" fill sizes="(max-width: 640px) 90vw, 30vw" unoptimized />
                        </div>
                        <div className="info-card-copy">
                          <span className="info-category">{category}</span>
                          <h3>{title}</h3>
                          <p>{loremIntro}</p>
                          <details className="info-read-more">
                            <summary>Read more <ChevronDown size={16} aria-hidden="true" /></summary>
                            <p>{loremBody}</p>
                          </details>
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}
              {info === "our-partners" && (
                <>
                  <h2>Partner directory</h2>
                  <div className="info-guide-list info-resource-grid">
                    {["One", "Two", "Three"].map((name) => (
                      <article className="info-update info-resource-card" key={name}>
                        <div className="info-logo-placeholder">
                          <Handshake size={32} aria-hidden="true" /> Logo placeholder
                        </div>
                        <div className="info-card-copy">
                          <h3>Sample Partner {name}</h3>
                          <p>{loremIntro}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}
              {sections && (
                <>
                  <p className="info-review-note">Placeholder text for layout preview.</p>
                  <article className="info-policy-document" aria-label={page.label}>
                    {sections.map(({ title }, index) => (
                      <section key={title} id={`policy-section-${index + 1}`} className="info-policy-section">
                        <h2><span>{String(index + 1).padStart(2, "0")}</span>{title}</h2>
                        <p>{loremIntro}</p>
                        <p>{loremBody}</p>
                      </section>
                    ))}
                  </article>
                </>
              )}
            </div>
            <aside className="info-sidebar" aria-labelledby="info-related-title">
              {sections && (
                <div className="info-policy-contents">
                  <h2 id="info-contents-title">On this page</h2>
                  <nav aria-labelledby="info-contents-title">
                    {sections.map(({ title }, index) => (
                      <a href={`#policy-section-${index + 1}`} key={title}>{title}</a>
                    ))}
                  </nav>
                </div>
              )}
              <h2 id="info-related-title">{policy ? "Website policies" : "News & Resources"}</h2>
              <nav aria-labelledby="info-related-title">
                {related.map(({ slug, label }) => (
                  <Link href={`/${slug}`} key={slug} aria-current={slug === info ? "page" : undefined}>
                    {label}<ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                ))}
              </nav>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
