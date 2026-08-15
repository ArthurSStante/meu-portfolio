import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const Header = () => {
  return (
    <header className="border-b border-gray-200 dark:border-gray-700">
      <nav className="max-w-4xl mx-auto flex items-center justify-between p-4">
        <Link
          href="/"
          className="font-bold font-heading text-lg dark:text-white"
        >
          Arthur Saltori Stante
        </Link>

        <div className="flex items-center gap-6 text-sm">
          <Link href="/" className="hover:text-blue-600 dark:text-gray-300">
            Home
          </Link>
          <Link
            href="/sobre"
            className="hover:text-blue-600 dark:text-gray-300"
          >
            Sobre
          </Link>
          <Link
            href="/projetos"
            className="hover:text-blue-600 dark:text-gray-300"
          >
            Projetos
          </Link>
          <Link
            href="/contato"
            className="hover:text-blue-600 dark:text-gray-300"
          >
            Contato
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
};

export default Header;
