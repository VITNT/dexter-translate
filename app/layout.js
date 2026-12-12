import "./globals.css";
import StructuredData from "../components/StructuredData";
import {
  absoluteUrl,
  siteAlternateName,
  siteDescription,
  siteName,
  siteTitle,
  siteUrl,
  socialLinks
} from "../lib/site";

const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION;

export const metadata = {
  metadataBase: siteUrl,
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    "sign language translator",
    "ASL translator",
    "ASL fingerspelling",
    "American Sign Language",
    "Cambodian Sign Language",
    "Khmer Sign Language",
    "CSL",
    "sign language dictionary",
    "learn sign language"
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  icons: {
    icon: "/logo.png",
    apple: "/logo.png"
  },
  openGraph: {
    type: "website",
    siteName,
    locale: "en_US",
    title: siteTitle,
    description: siteDescription,
    url: "/"
  },
  twitter: {
    card: "summary_large_image"
  },
  ...(googleSiteVerification && {
    verification: { google: googleSiteVerification }
  })
};

const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": absoluteUrl("/#organization"),
      name: siteName,
      alternateName: siteAlternateName,
      url: siteUrl.toString(),
      logo: absoluteUrl("/logo.png"),
      sameAs: socialLinks.map((link) => link.url)
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      name: siteName,
      alternateName: siteAlternateName,
      url: siteUrl.toString(),
      description: siteDescription,
      inLanguage: ["en", "km"],
      publisher: { "@id": absoluteUrl("/#organization") }
    }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StructuredData data={siteStructuredData} />
        {children}
      </body>
    </html>
  );
}
