import Header from "@/components/Header";
import "./globals.css";

export const metadata = {
  title: "Arthur Silva | Desenvolvedor",
  description:
    "Portfólio de Arthur Silva, desenvolvedor front-end e fullstack.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
