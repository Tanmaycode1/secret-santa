import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import Curtain from "@/components/Curtain";
import "./globals.css";

const poster = Bricolage_Grotesque({ variable: "--font-poster", subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  title: "Secret Santa",
  description: "Make a room, send the link, draw names, and open gifts together on the 25th.",
};

export const viewport: Viewport = { themeColor: "#ee2b24" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poster.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Curtain>{children}</Curtain>
      </body>
    </html>
  );
}
