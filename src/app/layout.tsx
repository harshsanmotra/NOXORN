import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: 'swap',
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "NOXORN - Advanced Robotic Automation & Inventory Visibility Solutions",
  description: "Leading provider of robotic floor care automation and inventory visibility solutions for grocery, retail, airports, universities, and hospitals. Transform your facility operations with cutting-edge AI-powered systems.",
  keywords: "robotic automation, floor care, inventory visibility, AI-powered systems, facility management, robotics as a service",
  authors: [{ name: "NOXORN" }],
  creator: "NOXORN",
  publisher: "NOXORN",
  icons: {
    icon: "/favicon.svg",
    apple: "/Logo_closeup.svg",
    shortcut: "/favicon.svg",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://noxorn.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "NOXORN - Advanced Robotic Automation Solutions",
    description: "Transform your facility operations with cutting-edge robotic automation and real-time inventory visibility solutions.",
    url: 'https://noxorn.com',
    siteName: 'NOXORN',
    images: [
      {
        url: '/Logo_closeup.svg',
        width: 1200,
        height: 630,
        alt: 'NOXORN Robotic Automation Solutions',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "NOXORN - Advanced Robotic Automation Solutions",
    description: "Transform your facility operations with cutting-edge robotic automation and real-time inventory visibility solutions.",
    images: ['/Logo_closeup.svg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* DNS Prefetch for performance */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/Logo_closeup.png" />
        <link rel="manifest" href="/manifest.json" />
        
        {/* Theme color */}
        <meta name="theme-color" content="#00d4ff" />
        <meta name="msapplication-TileColor" content="#00d4ff" />
        
        {/* Viewport optimization */}
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        
        {/* Performance hints */}
        <link rel="preload" href="/Logo_closeup.svg" as="image" type="image/svg+xml" />
        <link rel="preload" href="/Logo_text.svg" as="image" type="image/svg+xml" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}