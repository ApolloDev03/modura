// import type { Metadata } from "next";
// import type { ReactNode } from "react";
// import { Manrope, Barlow_Condensed } from "next/font/google";

// import "./globals.css";

// import PageLoader from "../../components/PageLoader";
// import TopBar from "../../components/TopBar";
// import Header from "../../components/Header";
// import GetInTouch from "../../components/GetInTouch";
// import Footer from "../../components/footer";

// const manrope = Manrope({
//   variable: "--font-manrope",
//   subsets: ["latin"],
//   display: "swap",
// });

// const barlowCondensed = Barlow_Condensed({
//   variable: "--font-barlow-condensed",
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
//   display: "swap",
// });

// export const metadata: Metadata = {
//   title: "Modura Design Group",
//   description:
//     "Architecture, Engineering, BIM, Structural Design and Outsourcing Services.",
// };

// export default function WebsiteLayout({
//   children,
// }: Readonly<{
//   children: ReactNode;
// }>) {
//   return (
//     <div
//       className={`
//         ${manrope.variable}
//         ${barlowCondensed.variable}
//         min-h-screen
//         font-sans
//         antialiased
//       `}
//     >
//       <PageLoader />

//       <TopBar />

//       <Header />

//       {children}

//       <GetInTouch />

//       <Footer />
//     </div>
//   );
// }

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Manrope, Barlow_Condensed } from "next/font/google";

import "./globals.css";

import PageLoader from "../../components/PageLoader";
import TopBar from "../../components/TopBar";
import Header from "../../components/Header";
import GetInTouch from "../../components/GetInTouch";
import Footer from "../../components/footer";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mvnlengineering.in"),

  title: {
    default: "Modura Design Group",
    template: "%s | Modura Design Group",
  },

  description:
    "Architecture, Engineering, BIM, Structural Design and Outsourcing Services.",

  keywords: [
    "Architecture",
    "Engineering",
    "BIM",
    "Structural Design",
    "Architectural Drafting",
    "3D Modeling",
    "Engineering Services",
    "Outsourcing Services",
  ],

  icons: {
    icon: "/og-logo.png",
    shortcut: "/og-logo.png",
    apple: "/og-logo.png",
  },

  openGraph: {
    type: "website",
    url: "https://mvnlengineering.in",
    siteName: "Modura Design Group",
    title: "Modura Design Group",
    description:
      "Architecture, Engineering, BIM, Structural Design and Outsourcing Services.",
    images: [
      {
        url: "/og-logo.png",
        width: 1200,
        height: 630,
        alt: "Modura Design Group",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Modura Design Group",
    description:
      "Architecture, Engineering, BIM, Structural Design and Outsourcing Services.",
    images: ["/og-logo.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function WebsiteLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div
      className={`
        ${manrope.variable}
        ${barlowCondensed.variable}
        min-h-screen
        font-sans
        antialiased
      `}
    >
      <PageLoader />

      <TopBar />

      <Header />

      {children}

      <GetInTouch />

      <Footer />
    </div>
  );
}