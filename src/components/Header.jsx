import Link from 'next/link';

const Header = () => {
  return (
    <header className="border-b border-gray-200">
      <nav className="max-w-4xl mx-auto flex items-center justify-between p-4">
        <Link href="/" className="font-bold text-lg">
          Arthur Saltori Stante
        </Link>

        <div className="flex gap-6 text-sm">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <Link href="/sobre" className="hover:text-blue-600">Sobre</Link>
          <Link href="/projetos" className="hover:text-blue-600">Projetos</Link>
          <Link href="/contato" className="hover:text-blue-600">Contato</Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;