import { Schibsted_Grotesk } from "next/font/google";

/** Headlines on the public site. Text stays in Geist. */
const headline = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted", display: "swap" });

export const publicFonts = headline.variable;
