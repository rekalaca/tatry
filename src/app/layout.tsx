import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import AutoRefreshOnUpdate from "@/components/AutoRefreshOnUpdate";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  variable: "--font-montserrat",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#060c14",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tatry-griswold.vercel.app"),
  title: "Tátra Túra 2027",
  applicationName: "Tátra Túra 2027",
  description: "Családi utazási notesz a szlovákiai Magas-Tátra téli utazáshoz: Villa Greystone apartman 49 fotóval, szobabeosztással és PDF dossziéval, autentikus Koliba éttermek (Koliba Tatry, Koliba Kamzík, Koliba Penzión), wellness, sípályák és autós kisokos.",
  appleWebApp: {
    capable: true,
    title: "Tátra Túra 2027",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    type: "website",
    locale: "hu_HU",
    url: "https://tatry-griswold.vercel.app",
    siteName: "Tátra Túra 2027",
    title: "Tátra Túra 2027",
    description: "Családi utazási notesz a szlovákiai Magas-Tátra téli utazáshoz: Villa Greystone apartman 49 fotóval, szobabeosztással és PDF dossziéval, autentikus Koliba éttermek (Koliba Tatry, Koliba Kamzík, Koliba Penzión), wellness, sípályák és autós kisokos.",
    images: [
      {
        url: "https://tatry-griswold.vercel.app/pictures/share.png",
        width: 940,
        height: 788,
        alt: "Tátra Túra 2027 • Magas-Tátra Családi Utazási Notesz",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tátra Túra 2027",
    description: "Családi utazási notesz a szlovákiai Magas-Tátra téli utazáshoz: Villa Greystone apartman fotókkal, szobabeosztással és hasznos infókkal.",
    images: ["https://tatry-griswold.vercel.app/pictures/share.png"],
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "none",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hu" className="scroll-smooth" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
      </head>
      <body className={`${montserrat.variable} min-h-screen flex flex-col bg-[#060c14] text-slate-100 antialiased selection:bg-sky-500 selection:text-white`}>
        <AutoRefreshOnUpdate />
        {children}
      </body>
    </html>
  );
}
