import type { Metadata } from "next";
import { ThemeProvider } from "@/context/ThemeContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Barun Bordoloi | Multidisciplinary Designer & Creative Studio",
  description: "Portfolio and creative studio of Barun Bordoloi. Branding Specialist, AI Creator, Broadcaster, Motion Designer, UI/UX Designer, and 3D Artist based in Assam, India. Helping businesses, startups, and governments build high-impact identities.",
  keywords: [
    "Barun Bordoloi",
    "Creative Designer",
    "Branding Specialist",
    "AI Creator",
    "Broadcaster",
    "Motion Designer",
    "UI/UX Designer",
    "3D Artist",
    "Assam",
    "Northeast India",
    "Government Campaigns",
    "Sports Branding",
    "Durand Cup Branding",
    "Assam Police Campaign"
  ],
  authors: [{ name: "Barun Bordoloi" }],
  openGraph: {
    title: "Barun Bordoloi | Multidisciplinary Designer & Creative Studio",
    description: "Official portfolio of Barun Bordoloi. Premium branding, motion graphics, AI video creation, and broadcast media production.",
    url: "https://barunbordoloi.com",
    siteName: "Barun Bordoloi Creative Studio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/logo-mine-barun.png",
        width: 800,
        height: 800,
        alt: "Barun Bordoloi Brand Logo"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Barun Bordoloi | Multidisciplinary Designer & Creative Studio",
    description: "Premium branding, motion graphics, AI video creation, and broadcast media production in Northeast India.",
    images: ["/logo-mine-barun.png"]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark" style={{ colorScheme: "dark" }}>
      <body className="min-h-full flex flex-col bg-background text-foreground bg-gradient-mesh font-sans">
        <ThemeProvider>
          <Navbar />
          <main className="flex-grow pt-24 sm:pt-28">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
