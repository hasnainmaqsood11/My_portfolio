import "@fontsource-variable/host-grotesk";
import "./charts.css";
import "./globals.css";
import { interests, site, skillGroups } from "@/data/site";

export const metadata = {
  metadataBase: new URL(site.url),
  title: site.metaTitle,
  description: site.metaDescription,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.metaTitle,
    description: site.metaDescription,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${site.name}, ${site.title}` }],
  },
  twitter: { card: "summary_large_image", title: site.metaTitle, description: site.metaDescription, images: ["/og.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#04060f", colorScheme: "dark" };

const person = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  url: site.url,
  image: `${site.url}/images/hasnain-garden.webp`,
  email: `mailto:${site.email}`,
  jobTitle: site.title,
  affiliation: { "@type": "CollegeOrUniversity", name: "Abasyn University" },
  address: { "@type": "PostalAddress", addressLocality: "Nowshera", addressRegion: "KPK", addressCountry: "PK" },
  knowsLanguage: ["ps", "ur", "en"],
  knowsAbout: [...new Set([...skillGroups.flatMap((g) => g.skills.map((s) => s.name)), ...interests])],
  sameAs: [site.github, site.instagram],
};

// Tells Google the site's name, and that this page is the profile of one person.
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: `${site.url}/`, name: site.name, alternateName: [new URL(site.url).hostname.replace("www.", "")], inLanguage: "en", publisher: { "@id": person["@id"] } },
    { "@type": "ProfilePage", "@id": `${site.url}/#profile`, url: `${site.url}/`, name: site.metaTitle, isPartOf: { "@id": `${site.url}/#website` }, mainEntity: person },
  ],
};

// Marks the page as animated before first paint. If the scripts never arrive, everything is shown after 3 seconds.
const boot = `(function(d){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("js");setTimeout(function(){if(!window.__motion)d.classList.remove("js")},3000)})(document.documentElement)`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
