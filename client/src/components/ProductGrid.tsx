import ProductCard from "./ProductCard";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  colorSwatches?: string[];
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
    <section className="py-16 px-6 bg-white dark:bg-background">
      <div className="max-w-7xl mx-auto">
        {title && (
          <div className="mb-10">
            <h2 className="text-xl md:text-2xl font-medium tracking-wide text-foreground">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-2 text-sm text-muted-foreground">
                {subtitle}
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              description={product.description}
              price={product.price}
              imageUrl={product.imageUrl}
              colorSwatches={product.colorSwatches}
              onClick={onProductClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
