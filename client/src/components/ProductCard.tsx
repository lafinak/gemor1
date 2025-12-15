import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  id: string;
  name: string;
  category: string;
  price: number;
  techSpec: string;
  imageUrl: string;
  isNew?: boolean;
  onClick?: (id: string) => void;
}

export default function ProductCard({
  id,
  name,
  category,
  price,
  techSpec,
  imageUrl,
  isNew = false,
  onClick,
}: ProductCardProps) {
  const handleClick = () => {
    if (onClick) {
      onClick(id);
    } else {
      console.log(`Product clicked: ${name}`);
    }
  };

  return (
    <article
      className="group cursor-pointer border border-border rounded-md overflow-hidden hover-elevate"
      onClick={handleClick}
      data-testid={`card-product-${id}`}
    >
      <div className="relative aspect-square bg-card overflow-hidden">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {isNew && (
          <Badge
            variant="secondary"
            className="absolute top-3 left-3 text-xs font-medium tracking-wider"
          >
            NEW
          </Badge>
        )}
      </div>
      
      <div className="space-y-2 p-4">
        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
          {category}
        </p>
        <h3 className="text-base font-semibold tracking-wide text-foreground uppercase leading-tight">
          {name}
        </h3>
        <p className="text-sm font-mono text-primary tracking-wide">
          {techSpec}
        </p>
        <p className="text-base font-semibold text-foreground pt-2">
          ${price.toLocaleString()}
        </p>
      </div>
    </article>
  );
}
