import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Where is My Time - Time Tracking with Google Calendar",
  description: "Effortless time tracking straight from your Google Calendar. Stop switching between apps and focus on what truly matters.",
  icons: {
    icon: [
      {
        url: '/whereismytime-logo.jpg',
        sizes: 'any',
      },
      {
        url: '/whereismytime-logo.jpg',
        sizes: '16x16',
        type: 'image/jpeg',
      },
      {
        url: '/whereismytime-logo.jpg',
        sizes: '32x32',
        type: 'image/jpeg',
      },
    ],
    apple: '/whereismytime-logo.jpg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-[var(--background-color)]">
      <body className="bg-[var(--background-color)]">
        <div className="relative flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
