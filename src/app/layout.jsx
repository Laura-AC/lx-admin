import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// import Navbar from "./components/Navbar";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

// Metadata (only once)
export const metadata = {
  title: "LX Property",
  description: "Real estate listings built with Next.js + Tailwind",
};

// Define RootLayout ONCE and export it as default
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} 
                    min-h-screen font-sans antialiased 
                    !bg-[#FFFFFF] text-gray-900`}
      >
        {/* <Navbar /> */}
        {children}
      </body>
    </html>
  );
}