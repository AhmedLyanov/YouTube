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
        <section className="flex">

          <aside className="w-64 shrink-0">
            <Sidebar />
          </aside>

          <main className="flex-1 pt-28">
            {children}
          </main>

        </section>
      </body>
    </html>
  );
}
