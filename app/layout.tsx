import type { Metadata } from "next";
import { Philosopher } from "next/font/google";
import "./globals.css";

const philosopher = Philosopher({
  subsets: ["latin"],
  weight: ["400", "700"]
});

export const metadata: Metadata = {
  title: "अनंदगढ़ की कहानी",
  description:
    "राजकुमारी आर्या और वीर की कहानी को सुनहरी सुबह से आने वाले तूफान तक अनुभव करें।"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi">
      <body className={philosopher.className}>{children}</body>
    </html>
  );
}
