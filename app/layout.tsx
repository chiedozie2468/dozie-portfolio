import type { Metadata, Viewport } from "next";
import { Comic_Neue, Geist } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { ConvexClientProvider } from "@/components/providers/convex-client-provider";
import { HeroThemeProvider } from "@/components/providers/hero-theme-provider";
import { SectionFocusProvider } from "@/components/providers/section-focus-provider";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const comicNeue = Comic_Neue({
  variable: "--font-comic",
  subsets: ["latin"],
  weight: ["700"],
});

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://dozie-portfolio-one.vercel.app");
const siteUrl = rawSiteUrl.replace(/\/+$/, "");

const seoTitle =
  "Chiedozie Onyekwelu (Dozie) — Full-Stack Software Engineer";
const seoDescription =
  "Official portfolio of Chiedozie Onyekwelu (Dozie) — Full-Stack Software Engineer building production-ready web & mobile applications, booking platforms, and real-time systems with Next.js, TypeScript, React, React Native, Node.js, and Convex.";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Chiedozie Onyekwelu",
      givenName: "Chiedozie",
      familyName: "Onyekwelu",
      alternateName: [
        "Dozie",
        "Chiedozie",
        "Onyekwelu Chiedozie",
        "Dozie Onyekwelu",
        "Cheidozie Onyekwelu",
        "Chiedozie Onyekwelus",
        "Cheidozie Onyekwelus",
        "Dozie Dev",
        "chiedozie2468",
      ],
      url: siteUrl,
      image: `${siteUrl}/opengraph-image`,
      jobTitle: "Full-Stack Software Engineer",
      description: seoDescription,
      email: "mailto:chiedozieonyekwelu989@gmail.com",
      telephone: "+2349153251972",
      address: {
        "@type": "PostalAddress",
        streetAddress: "20 Abeokuta, Owode Onirin",
        addressLocality: "Lagos",
        addressRegion: "Lagos State",
        addressCountry: "NG",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Miva Open University",
      },
      knowsAbout: [
        "Software Engineering",
        "Full-Stack Web Development",
        "Mobile App Development",
        "JavaScript",
        "TypeScript",
        "React",
        "React Native",
        "Next.js",
        "Tailwind CSS",
        "Node.js",
        "PostgreSQL",
        "MongoDB",
        "Convex",
        "Firebase",
        "AWS",
        "Docker",
        "UI/UX Engineering",
      ],
      sameAs: [
        "https://github.com/chiedozie2468",
        "https://www.linkedin.com/in/chiedozie-onyekwelu-618991303/",
        "https://instagram.com/chiedozie",
        "https://wa.me/2349153251972",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Chiedozie Onyekwelu (Dozie) — Full-Stack Software Engineer Portfolio",
      alternateName: ["Dozie Portfolio", "Chiedozie Portfolio"],
      description: seoDescription,
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: seoTitle,
      description: seoDescription,
      mainEntity: {
        "@id": `${siteUrl}/#person`,
      },
    },
    {
      "@type": "ItemList",
      "@id": `${siteUrl}/#projects`,
      name: "Selected Production Work by Chiedozie Onyekwelu (Dozie)",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "SoftwareApplication",
            name: "KollaTunez Tours",
            url: "https://kollatuneztours.com/",
            applicationCategory: "TravelApplication",
            creator: { "@id": `${siteUrl}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "SoftwareApplication",
            name: "Followpoint",
            url: "https://www.followpoint.ng/",
            applicationCategory: "BusinessApplication",
            creator: { "@id": `${siteUrl}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "SoftwareApplication",
            name: "TechFasta",
            url: "https://www.techfasta.com/",
            applicationCategory: "WebApplication",
            creator: { "@id": `${siteUrl}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "SoftwareApplication",
            name: "NogaData JSAP",
            url: "https://www.nogadata.com/jsap",
            applicationCategory: "EducationalApplication",
            creator: { "@id": `${siteUrl}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 5,
          item: {
            "@type": "SoftwareApplication",
            name: "The Bridge",
            url: "https://bridge-zeta-dun.vercel.app/",
            applicationCategory: "BusinessApplication",
            creator: { "@id": `${siteUrl}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 6,
          item: {
            "@type": "SoftwareApplication",
            name: "Workason",
            url: "https://workason.vercel.app/",
            applicationCategory: "BusinessApplication",
            creator: { "@id": `${siteUrl}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 7,
          item: {
            "@type": "WebApplication",
            name: "BloomieSleekStyle",
            url: "https://www.bloomiejsleekstyle.com/",
            applicationCategory: "ShoppingApplication",
            creator: { "@id": `${siteUrl}/#person` },
          },
        },
      ],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seoTitle,
    template: "%s — Chiedozie Onyekwelu (Dozie)",
  },
  description: seoDescription,
  applicationName: "Chiedozie Onyekwelu Portfolio",
  authors: [{ name: "Chiedozie Onyekwelu", url: siteUrl }],
  creator: "Chiedozie Onyekwelu",
  publisher: "Chiedozie Onyekwelu",
  category: "technology",
  keywords: [
    "Chiedozie Onyekwelu",
    "Dozie",
    "Chiedozie",
    "Onyekwelu Chiedozie",
    "Dozie Onyekwelu",
    "Cheidozie Onyekwelu",
    "Chiedozie Onyekwelus",
    "Cheidozie Onyekwelus",
    "Dozie Portfolio",
    "Chiedozie Portfolio",
    "Chiedozie Onyekwelu Portfolio",
    "chiedozie2468",
    "Software Engineer",
    "Software Developer",
    "Full-Stack Developer",
    "Full-Stack Software Engineer",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "Mobile App Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "JavaScript Developer",
    "React Native Developer",
    "Convex Developer",
    "Software Engineer in Nigeria",
    "Software Developer in Lagos",
    "Remote Full-Stack Engineer",
    "Hire Full-Stack Engineer",
    "Miva Open University Computer Science",
    "KollaTunez Tours",
    "Followpoint",
    "TechFasta",
    "NogaData JSAP",
    "The Bridge Hospitality",
    "Workason",
    "BloomieSleekStyle",
  ],
  icons: {
    icon: [
      { url: "/icon-192.png?v=3", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico?v=3", sizes: "any" },
    ],
    shortcut: [{ url: "/favicon.ico?v=3" }],
    apple: [
      { url: "/apple-touch-icon.png?v=3", sizes: "180x180", type: "image/png" },
    ],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Chiedozie Onyekwelu (Dozie) — Full-Stack Software Engineer",
    title: seoTitle,
    description: seoDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Chiedozie Onyekwelu (Dozie) — Full-Stack Software Engineer",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    creator: "@chiedozie",
    images: [
      {
        url: "/twitter-image",
        width: 1200,
        height: 630,
        alt: "Chiedozie Onyekwelu (Dozie) — Full-Stack Software Engineer",
      },
    ],
  },
  verification: {
    other: {
      me: ["mailto:chiedozieonyekwelu989@gmail.com", siteUrl],
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#100E0D" },
    { media: "(prefers-color-scheme: light)", color: "#100E0D" },
  ],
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
      className={`${geistSans.variable} ${comicNeue.variable} min-h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col bg-[var(--studio-bg)] text-[var(--studio-heading)]"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <ConvexClientProvider>
            <SectionFocusProvider>
              <HeroThemeProvider>
                <Navbar />
                <main className="relative flex-1">{children}</main>
                <Footer />
              </HeroThemeProvider>
            </SectionFocusProvider>
          </ConvexClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
