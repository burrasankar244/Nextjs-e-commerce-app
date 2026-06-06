export default function ProductsLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
      <div>
        <div className="bg-gray-50 border-b border-gray-200 px-8 py-3">
          <nav className="flex gap-4 text-sm text-gray-500">
            <a href="/products" className="hover:text-blue-500 transition">
              All Products
            </a>
            <span>·</span>
            <a href="/products?sort=sale" className="hover:text-blue-500 transition">
              On Sale
            </a>
          </nav>
        </div>
  
        {children}
      </div>
    );
}