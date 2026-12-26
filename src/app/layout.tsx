
import type {Metadata} from 'next';
import './globals.css';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/toaster";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: 'DU Graphics Printers | Premium Graphic & Printing Solutions',
  description: 'DU Graphics & Printers, Lahore — top-quality graphic design, expert printing services, custom notebooks, stationery and marketing materials, serving clients across Pakistan.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700;800&family=Sora:wght@400;600;700;800&display=swap" rel="stylesheet" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "DU Graphics Printers",
              "image": "https://du-graphic-pro.vercel.app/logo-final.png",
              "@id": "",
              "url": "https://du-graphic-pro.vercel.app",
              "telephone": "+923194007041",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Ahata Chuni Lal, Street #2 Cattle Park Road, Anarkali Bazaar",
                "addressLocality": "Lahore",
                "postalCode": "54000",
                "addressCountry": "PK"
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday"
                ],
                "opens": "09:00",
                "closes": "18:00"
              },
              "sameAs": [
                "https://www.instagram.com/dugraphicsprinters"
              ]
            }
          `}
        </script>
      </head>
      <body className="font-body antialiased selection:bg-neon-lime selection:text-deep-charcoal bg-deep-charcoal">
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFloat />
        <Toaster />
      </body>
    </html>
  );
}
