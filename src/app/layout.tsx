import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/Navbar";
import Breadcrumb from "@/components/Breadcrumb";
import Providers from "@/components/Providers";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LoadingProvider, LoadingOverlay } from "@/contexts/LoadingContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Company Website",
  description: "Professional company website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <ThemeProvider>
            <LoadingProvider>
              <AuthProvider>
                <Navbar />
                <Breadcrumb />
                <main>{children}</main>
                <LoadingOverlay />
              </AuthProvider>
            </LoadingProvider>
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
