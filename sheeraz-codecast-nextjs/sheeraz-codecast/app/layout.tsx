import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
export const metadata: Metadata = {
 title: "Sheeraz's CodeCast | Digital Experiences, Engineered",
 description: "Independent software development studio by Sheeraz Mughal. Web apps, SaaS products, mobile apps and custom software.",
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Navbar/><main>{children}</main><Footer/></body></html>}
