import { policyLinks, resourceLinks } from "./info-links";

export const loremIntro = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
export const loremBody = "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.";

export const resourceCards = {
  blogs: [
    { title: "Lorem ipsum dolor sit amet", category: "Study abroad", image: "/images/study.webp" },
    { title: "Consectetur adipiscing elit", category: "Skilled immigration", image: "/images/skilled.webp" },
    { title: "Sed do eiusmod tempor", category: "Business migration", image: "/images/business.webp" },
  ],
  "news-and-updates": [
    { title: "Incididunt ut labore et dolore", category: "News", image: "/images/about.webp" },
    { title: "Magna aliqua ut enim", category: "Updates", image: "/images/uk.webp" },
    { title: "Ad minim veniam", category: "Updates", image: "/images/canada.webp" },
  ],
};
export const policySections = {
  "privacy-policy": [
    { title: "Information requested in an enquiry" },
    { title: "Contact about your request" },
    { title: "External contact options" },
  ],
  "terms-and-conditions": [
    { title: "Information on this website" },
    { title: "Consultations and enquiries" },
    { title: "Using website content" },
  ],
  "immigration-disclaimer": [
    { title: "Preliminary guidance" },
    { title: "Decisions and requirements" },
    { title: "Individual circumstances" },
  ],
} satisfies Record<(typeof policyLinks)[number]["slug"], readonly { title: string }[]>;

export const infoPages = [
  { ...resourceLinks[0], description: "Practical planning guides for study abroad, skilled immigration, business migration and investment migration." },
  { ...resourceLinks[1], description: "Updates from Aarez Global and links to the latest information on our website." },
  { ...resourceLinks[2], description: "Information about Aarez Global’s verified institutional and business relationships." },
  { ...policyLinks[0], description: "How enquiry information is collected through the Aarez Global website." },
  { ...policyLinks[1], description: "Information about using the Aarez Global website and requesting a consultation." },
  { ...policyLinks[2], description: "The scope of Aarez Global’s preliminary guidance and eligibility assessments." },
] as const;
