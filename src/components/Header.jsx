"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/sobre", label: "Sobre" },
  { href: "/projetos", label: "Projetos" },
  { href: "/contato", label: "Contato" },
];

const Header = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-zinc-900/70 border-b border-zinc-200 dark:border-zinc-800">
      <nav className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 items-center p-4">
        {/* Nome - esquerda */}
        <Link
          href="/"
          className="flex items-center gap-2 justify-self-start"
          onClick={closeMenu}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600"></span>
          </span>
          <span className="font-heading font-bold text-lg text-zinc-900 dark:text-white">
            Arthur Stante
          </span>
        </Link>

        {/* Links - centro (desktop) */}
        <div className="hidden md:flex items-center justify-center gap-6 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative transition-colors group ${
                pathname === link.href
                  ? "text-blue-600 dark:text-blue-400 font-medium"
                  : "text-zinc-600 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400"
              }`}
            >
              {link.label}
              <span
                className={`absolute left-0 -bottom-1 h-0.5 bg-blue-600 dark:bg-blue-400 transition-all duration-300 ${
                  pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                }`}
              ></span>
            </Link>
          ))}
        </div>

        {/* Botão CV + tema - direita (desktop) */}
        <div className="hidden md:flex items-center justify-end gap-3">
          <ThemeToggle />
          <a
            href="/Arthur-Saltori-Stante-Curriculo.pdf"
            download
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-blue-700 transition-colors"
          >
            <Download size={16} /> Currículo
          </a>
        </div>

        {/* Botões mobile: tema + hambúrguer */}
        <div className="flex items-center justify-end gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="p-2 text-zinc-700 dark:text-zinc-300"
            aria-label="Abrir menu"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Menu Mobile com animação */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-zinc-200 dark:border-zinc-800 px-4 py-4 flex flex-col gap-4 text-sm bg-white/95 dark:bg-zinc-900/95">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className={
                pathname === link.href
                  ? "text-blue-600 dark:text-blue-400 font-medium"
                  : "text-zinc-600 dark:text-zinc-300"
              }
            >
              {link.label}
            </Link>
          ))}
          <a
            href="/curriculo-arthur-stante.pdf"
            download
            className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            <Download size={16} /> Baixar Currículo
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
