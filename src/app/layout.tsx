import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Auto Detailing & Myjnia Premium — Wycena Online",
  description:
    "Profesjonalny auto detailing, korekta lakieru, powłoki ceramiczne i pielęgnacja wnętrza. Sprawdź cenę w 30 sekund i zarezerwuj termin z telefonu.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className="min-h-screen bg-[#090a0d] text-zinc-100 selection:bg-amber-500/30 selection:text-amber-200">
        {children}
      </body>
    </html>
  );
}
