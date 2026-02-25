import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "ApexQuests — Georgia's Most Fun Adventure Travel",
  description: "Group tours, private tours, transfers, and activity tickets in the Republic of Georgia. The most epic quests start here.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,600;0,700;0,800;0,900;1,800&family=Unbounded:wght@400;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "'Nunito', sans-serif", background: "#FFFCF5", margin: 0 }}>
        <Navbar />
        <div style={{ paddingTop: 64 }}>
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}