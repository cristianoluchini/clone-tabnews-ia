import { Dancing_Script, Quicksand } from "next/font/google";
import "./globals.css";

const dancing = Dancing_Script({ subsets: ["latin"], variable: "--font-dancing" });
const quicksand = Quicksand({ subsets: ["latin"], variable: "--font-quicksand" });

export const metadata = {
  title: "Uma carta pra você",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${dancing.variable} ${quicksand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
