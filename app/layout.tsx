import type { Metadata, Viewport } from "next";
import { Poppins, Open_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import SmoothScroll from "@/components/SmoothScroll";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const BASE_URL = 'https://educorenextgen.com';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "EduCore Institute - Professional Training & Education",
    template: "%s | EduCore Institute",
  },
  description: "Leading educational institute offering courses in Finance, Management, Health & Safety, AI Consultancy, Cloud Consultancy, German Language, and Multimedia. Study abroad programs available.",
  keywords: "education, training, courses, finance, management, health safety, AI consultancy, cloud consultancy, German language, multimedia, study abroad",
  authors: [{ name: "EduCore Institute" }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "EduCore Institute - Professional Training & Education",
    description: "Leading educational institute offering professional courses and training programs",
    type: "website",
    url: BASE_URL,
    siteName: "EduCore Institute",
    images: [
      {
        url: '/slider-1.jpg',
        width: 1200,
        height: 630,
        alt: 'EduCore Institute - Professional Training & Education',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "EduCore Institute - Professional Training & Education",
    description: "Leading educational institute offering professional courses and training programs",
    images: ['/slider-1.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#4F46E5',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${openSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                '@context': 'https://schema.org',
                '@type': 'EducationalOrganization',
                name: 'EduCore NextGen Institute',
                url: BASE_URL,
                logo: `${BASE_URL}/educore-logo.png`,
                email: 'info@educorenextgen.com',
                telephone: '+971581623555',
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: 'OF0105, Arif & Bintoak Building, AL Karama',
                  addressLocality: 'Dubai',
                  addressCountry: 'AE',
                },
                sameAs: [
                  'https://www.facebook.com/share/18qik3i7sC',
                  'https://x.com/EDUCORENEX',
                  'https://linkedin.com/company/educore',
                  'https://www.instagram.com/educorenextgen',
                  'https://youtube.com/@educorenextgen',
                ],
              },
              {
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                name: 'EduCore Institute',
                url: BASE_URL,
              },
            ]),
          }}
        />
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <Chatbot />
        <SmoothScroll />
      </body>
    </html>
  );
}
