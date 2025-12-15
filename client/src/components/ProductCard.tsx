interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  colorSwatches?: string[];
  onClick?: (id: string) => void;
}

export default function ProductCard({
  id,
  name,
  description,
  price,
  imageUrl,
  colorSwatches = [],
  onClick,
}: ProductCardProps) {
  const handleClick = () => {
    if (onClick) {
      onClick(id);
    }
  };

  return (
    <article
      className="group cursor-pointer text-center"
      onClick={handleClick}
      data-testid={`card-product-${id}`}
    >
      <div className="relative aspect-square bg-gray-50 dark:bg-gray-900 mb-3 overflow-hidden">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      
      {colorSwatches.length > 0 && (
        <div className="flex justify-center gap-1 mb-3">
          {colorSwatches.map((swatch, index) => (
            <div
              key={index}
              className="w-8 h-10 rounded-sm overflow-hidden border border-gray-200 dark:border-gray-700"
            >
              <img
                src={swatch}
                alt={`Color variant ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      )}

      <h3 className="text-sm font-medium text-foreground mb-1">
        {name}
      </h3>
      <p className="text-sm text-muted-foreground mb-2 px-2">
        {description}
      </p>
      <p className="text-sm font-semibold text-foreground">
        ${price.toLocaleString()}.00
      </p>
    </article>
  );
}
