import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Nunito_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'MDB Cycle Mart - Latest Bike Parts & Cycles in Kenya',
  description: 'Affordable Bike Parts for sale in Kenya at MDB Cycle Mart. Discover latest models, expert servicing, and all cycling needs met. Shop now for a superior riding experience!',
  keywords: ["bike parts, cycling, Kenya, bicycle, mountain bikes, road bikes, gravel bikes, bike accessories, bike repair, cycle mart, MDB Cycle Mart"],
  openGraph: {
    "title": "MDB Cycle Mart - Latest Bike Parts & Cycles in Kenya",
    "description": "Affordable Bike Parts for sale in Kenya at MDB Cycle Mart. Discover latest models, expert servicing, and all cycling needs met. Shop now for a superior riding experience!",
    "url": "https://www.mdbcyclemart.com",
    "siteName": "MDB Cycle Mart",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/close-up-cyclist-woman-outdors_23-2149647387.jpg",
        "alt": "MDB Cycle Mart Hero Image"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "MDB Cycle Mart - Latest Bike Parts & Cycles in Kenya",
    "description": "Affordable Bike Parts for sale in Kenya at MDB Cycle Mart. Discover latest models, expert servicing, and all cycling needs met. Shop now for a superior riding experience!",
    "images": [
      "http://img.b2bpic.net/free-photo/close-up-cyclist-woman-outdors_23-2149647387.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${nunitoSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
