import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bflexi | Investor",
  description:
    "Bflexi is a platform that allows you to invest in a variety of projects and earn a return on your investment.",
  icons: {
    icon: "/logoo.svg",
  },
  openGraph: {
    title: "Bflexi | Investor",
    description:
      "Bflexi is a platform that allows you to invest in a variety of projects and earn a return on your investment.",
    url: "https://main.d1zcj67kn5bibs.amplifyapp.com/",
    siteName: "Bflexi | Investor",
    images: [
      {
        url: "/adminLogo.svg",
        width: 1200,
        height: 630,
        alt: "Bflexi | Investor",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bflexi | Investor",
    description:
      "Bflexi is a platform that allows you to invest in a variety of projects and earn a return on your investment.",
    images: ["/adminLogo.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#fff",
              color: "#1f2937",
              borderRadius: "8px",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
            },
            success: {
              iconTheme: {
                primary: "#10b981",
                secondary: "#fff",
              },
            },
            error: {
              iconTheme: {
                primary: "#ef4444",
                secondary: "#fff",
              },
            },
          }}
        />
      </body>
    </html>
  );
}
