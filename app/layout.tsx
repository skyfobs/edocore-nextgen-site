import type { Metadata } from "next";
import { Poppins, Open_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";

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

export const metadata: Metadata = {
  title: "EduCore Institute - Professional Training & Education",
  description: "Leading educational institute offering courses in Finance, Management, Health & Safety, AI Consultancy, Cloud Consultancy, German Language, and Multimedia. Study abroad programs available.",
  keywords: "education, training, courses, finance, management, health safety, AI consultancy, cloud consultancy, German language, multimedia, study abroad",
  authors: [{ name: "EduCore Institute" }],
  openGraph: {
    title: "EduCore Institute - Professional Training & Education",
    description: "Leading educational institute offering professional courses and training programs",
    type: "website",
  },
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
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
