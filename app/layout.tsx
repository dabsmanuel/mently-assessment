import type { Metadata } from "next";
import { Chivo } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/appContext";


const chivo = Chivo({
  variable: "--font-chivo",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Techrity",
  description: "Techrity Job Assessment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={chivo.variable}>
      <body className="font-sans">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}