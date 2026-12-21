import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const display = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-display", display: "swap" });

const url = "https://girija-portfolio-coral.vercel.app";
const title = "Girija Shankar Dwivedi | GenAI & LLM Solution Architect";
const desc = "Engineering manager and GenAI & LLM solution architect. Enterprise RAG, MCP, Spring AI, intelligent document platforms and distributed architecture.";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: title, template: "%s | Girija Shankar Dwivedi" },
  description: desc,
  alternates: { canonical: "/" },
  openGraph: { title, description: desc, url, type: "website", siteName: "Girija Shankar Dwivedi", locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description: desc },
  authors: [{ name: "Girija Shankar Dwivedi" }],
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#101827" };

const jsonLd = {
  "@context": "https://schema.org", "@type": "Person", name: "Girija Shankar Dwivedi",
  jobTitle: "GenAI & LLM Solution Architect, Engineering Manager", url,
  worksFor: { "@type": "Organization", name: "Foxit" },
  address: { "@type": "PostalAddress", addressLocality: "Noida", addressCountry: "IN" },
  sameAs: ["https://linkedin.com/in/girija-shankar-dwivedi-bb116a160", "https://github.com/girijashankar98"],
  knowsAbout: ["Generative AI", "Retrieval-Augmented Generation", "Model Context Protocol", "Spring AI", "Solution architecture", "AWS", "Microservices"],
};

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${display.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
