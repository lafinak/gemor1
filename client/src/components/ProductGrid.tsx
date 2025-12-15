import ProductCard from "./ProductCard";

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  techSpec: string;
  imageUrl: string;
  isNew?: boolean;
}

interface ProductGridProps {
  title?: string;
  subtitle?: string;
  products: Product[];
  onProductClick?: (id: string) => void;
}

export default function ProductGrid({
  title = "FEATURED PRODUCTS",
  subtitle,
  products,
  onProductClick,
}: ProductGridProps) {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold tracking-wider text-foreground uppercase">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-muted-foreground tracking-wide">
              {subtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onClick={onProductClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
