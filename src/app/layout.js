import "./globals.css";
import Navbar from "../components/Navbar";
import PageWrapper from "../components/PageWrapper"; // Import the wrapper
import { Inter, Playfair_Display } from "next/font/google";
import ProgressButton from "../components/ProgressButton";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata = {
  title: "Muhammad Shakeel — CyberMaster",
  description: "Expert network engineering services and MikroTik training by Muhammad Shakeel. Delivering enterprise-grade routing, switching, and secure network solutions",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <Navbar />
        <PageWrapper>
        <main>{children}</main>
        </PageWrapper>
        <ProgressButton />
      </body>
    </html>
  );
}
