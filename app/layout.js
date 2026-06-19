import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "Undangan Pernikahan",
  description: "Dengan penuh sukacita, kami mengundang Anda ke hari bahagia kami.",
};

export default function RootLayout({ children }) {
  const cls = display.variable + " " + body.variable;
  return (
    <html lang="id" className={cls}>
      <body>{children}</body>
    </html>
  );
}
