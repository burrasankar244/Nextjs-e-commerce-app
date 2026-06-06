import Link from 'next/link';
import CartIcon from './CartIcon';

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white px-8 py-4 flex justify-between items-center">
      <Link
        href="/"
        className="text-xl font-bold text-blue-400"
      >
        Store
      </Link>

      <nav className="flex gap-6 text-gray-700">
        <Link
          href="/products"
          className="transition hover:text-blue-600"
        >
          Products
        </Link>

        <Link
          href="/about"
          className="transition hover:text-blue-600"
        >
          About
        </Link>

        <CartIcon />
      </nav>
    </header>
  );
}