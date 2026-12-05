import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "MARVEL: THE ROAD TO DOOMSDAY — Interactive Multiverse Encyclopedia",
  description:
    "Before the end of everything, understand everything. The ultimate interactive guide to the MCU, Doctor Doom, X-Men, Fantastic Four, Incursions, and Secret Wars.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-[#050507] text-gray-100 selection:bg-emerald-500/30 selection:text-emerald-200"
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
