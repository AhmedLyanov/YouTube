import type { Metadata } from "next";
import { Roboto } from "next/font/google";

import { Header } from "@/src/widgets/header/header";
import { Sidebar } from "@/src/widgets/sidebar/";

import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "YouTube",
  description: "Analog YouTube",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} h-full antialiased`}
    >
      <body>
        <Header />
        <Sidebar />

        <main className="pt-28 pl-64">          
          {children}
        </main>
      </body>
    </html>
  );
}
