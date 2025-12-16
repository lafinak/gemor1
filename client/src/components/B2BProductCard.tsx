import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

interface B2BProductCardProps {
  id: string;
  category: string;
  title: string;
  description: string;
  imageUrl: string;
  buttonText?: string;
  tag?: string;
  priceLabel?: string;
}

export default function B2BProductCard({
  id,
  category,
  title,
  description,
  imageUrl,
  buttonText = "Mám záujem o výrobu",
  tag = "B2B Kontrakt",
  priceLabel = "Výroba na zákazku",
}: B2BProductCardProps) {
  return (
    <Card 
      className="overflow-hidden group"
      data-testid={`card-product-${id}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-900">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="text-xs font-medium">
            {tag}
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-6">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase mb-2">
          {category}
        </p>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
          {description}
        </p>
        
        <div className="flex items-center justify-between gap-4 pt-4 border-t border-border">
          <span className="text-sm font-medium text-foreground">
            {priceLabel}
          </span>
          <Link href={`/contact?product=${id}`}>
            <Button 
              size="sm"
              data-testid={`button-interest-${id}`}
            >
              {buttonText}
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
