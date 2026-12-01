import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "JAC MediaLand IT Solutions | Enterprise Software, Cloud & Media",
    template: "%s | JAC MediaLand IT Solutions",
  },
  description:
    "Official corporate portal of JAC MediaLand IT Solutions. Delivering custom enterprise web platforms, mobile engineering, cloud infrastructure, cybersecurity, and digital media production.",
  keywords: [
    "JAC MediaLand",
    "JAC MediaLand IT Solutions",
    "Enterprise Software",
    "Web Development",
    "Cloud Solutions",
    "DevOps",
    "Cybersecurity",
    "UI/UX Design",
    "IT Consulting",
  ],
  authors: [{ name: "JAC MediaLand IT Solutions" }],
  creator: "JAC MediaLand IT Solutions",
  publisher: "JAC MediaLand IT Solutions",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://jacmedialand.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://jacmedialand.com",
    siteName: "JAC MediaLand IT Solutions",
    title: "JAC MediaLand IT Solutions | Enterprise Software, Cloud & Media",
    description:
      "Engineering modern enterprise digital solutions, cloud systems, and high-impact media architectures.",
    images: [
      {
        url: "/assets/branding/logo-white.jpg",
        width: 1200,
        height: 630,
        alt: "JAC MediaLand IT Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JAC MediaLand IT Solutions",
    description: "Enterprise Software, Cloud & Digital Media Solutions",
    images: ["/assets/branding/logo-white.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-black text-white antialiased selection:bg-white selection:text-black min-h-screen flex flex-col justify-between">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

