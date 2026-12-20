import { Geist_Mono, Montserrat, Playfair_Display } from "next/font/google";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });

const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const fontVariables = [montserrat.variable, geistMono.variable, playfair.variable].join(" ");
