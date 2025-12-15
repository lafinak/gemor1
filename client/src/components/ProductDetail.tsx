import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft } from "lucide-react";

interface ProductSpec {
  label: string;
  value: string;
}

interface ProductDetailProps {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  techSpecs: ProductSpec[];
  materials: string[];
  imageUrl: string;
  sizes?: string[];
  colors?: string[];
  isNew?: boolean;
  onBack?: () => void;
}

export default function ProductDetail({
  name,
  category,
  price,
  description,
  techSpecs,
  materials,
  imageUrl,
  sizes = ["S", "M", "L", "XL", "XXL"],
  colors = ["Black", "Ranger Green", "Wolf Grey"],
  isNew = false,
  onBack,
}: ProductDetailProps) {
  const { toast } = useToast();
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");

  const handleAddToWishlist = () => {
    if (!selectedSize || !selectedColor) {
      toast({
        title: "Selection Required",
        description: "Please select a size and color.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Added to Wishlist",
      description: `${name} - ${selectedColor} / ${selectedSize}`,
    });
  };

  return (
    <div className="min-h-screen bg-background pt-16">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="mb-8 text-muted-foreground"
          data-testid="button-back"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Products
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="aspect-square bg-card rounded-md overflow-hidden">
            <img
              src={imageUrl}
              alt={name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  {category}
                </p>
                {isNew && (
                  <Badge variant="secondary" className="text-xs">
                    NEW
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-wider text-foreground uppercase">
                {name}
              </h1>
              <p className="mt-4 text-2xl font-medium text-foreground">
                ${price.toLocaleString()}
              </p>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {description}
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium tracking-wider text-muted-foreground uppercase mb-2">
                  Color
                </label>
                <Select value={selectedColor} onValueChange={setSelectedColor}>
                  <SelectTrigger
                    className="bg-muted border-border"
                    data-testid="select-color"
                  >
                    <SelectValue placeholder="Select color" />
                  </SelectTrigger>
                  <SelectContent>
                    {colors.map((color) => (
                      <SelectItem key={color} value={color}>
                        {color}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium tracking-wider text-muted-foreground uppercase mb-2">
                  Size
                </label>
                <Select value={selectedSize} onValueChange={setSelectedSize}>
                  <SelectTrigger
                    className="bg-muted border-border"
                    data-testid="select-size"
                  >
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
                  <SelectContent>
                    {sizes.map((size) => (
                      <SelectItem key={size} value={size}>
                        {size}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button
              size="lg"
              onClick={handleAddToWishlist}
              className="w-full py-6 text-sm font-semibold tracking-widest"
              data-testid="button-add-wishlist"
            >
              ADD TO WISHLIST
            </Button>

            <div className="border-t border-border pt-8">
              <h3 className="text-sm font-semibold tracking-wider text-foreground uppercase mb-4">
                Technical Specifications
              </h3>
              <dl className="space-y-3">
                {techSpecs.map((spec) => (
                  <div key={spec.label} className="flex justify-between gap-4">
                    <dt className="text-sm text-muted-foreground">
                      {spec.label}
                    </dt>
                    <dd className="text-sm font-mono text-primary">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border-t border-border pt-8">
              <h3 className="text-sm font-semibold tracking-wider text-foreground uppercase mb-4">
                Materials
              </h3>
              <ul className="space-y-2">
                {materials.map((material) => (
                  <li
                    key={material}
                    className="flex items-center gap-3 text-sm text-foreground"
                  >
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {material}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
