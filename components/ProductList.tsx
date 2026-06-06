interface Product {
    id: number;
    title: string;
    price: number;
    thumbnail: string;
    category: string;
  }
  
  interface ProductListProps {
    products: Product[];
  }
  
  export default function ProductList({ products }: ProductListProps) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    );
  }
  
  function ProductCard({ product }: { product: Product }) {
    return (
      <div className="border border-gray-200 rounded-xl overflow-hidden transition group">
        <a href={`/products/${product.id}`}>
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-48 object-cover transition duration-300"
          />
          <div className="p-4">
            <p className="text-xs text-gray-400 tracking-wide mb-1">
              {product.category}
            </p>
            <h3 className="font-semibold text-gray-900 line-clamp-2">{product.title}</h3>
            <p className="text-blue-600 font-bold mt-2">${product.price}</p>
          </div>
        </a>
      </div>
    );
  }