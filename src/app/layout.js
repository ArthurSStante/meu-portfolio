import { Manrope, Space_Grotesk } from "next/font/google";
import Header from "@/components/Header";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";
import Footer from "@/components/Footer";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-spaceGrotesk",
});

export const metadata = {
  title: "Arthur Saltori Stante | Desenvolvedor",
  description:
    "Portfólio de Arthur Saltori Stante, desenvolvedor front-end e fullstack.",
  template: "%s | Arthur Saltori Stante",
  openGraph: {
    title: "Arthur Saltori Stante | Desenvolvedor Front-end",
    description: "Portfólio de Arthur Saltori Stante, desenvolvedor front-end.",
    url: "https://meu-portfolio-eta-ten.vercel.app/",
    siteName: "Arthur Saltori Stante - Portfólio",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${manrope.variable} ${spaceGrotesk.variable} font-sans`}
      >
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
