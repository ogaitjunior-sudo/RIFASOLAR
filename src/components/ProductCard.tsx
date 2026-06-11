import { Heart, Home, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { imageFor } from "@/lib/gallery";
import type { Product } from "@/lib/types";

function productVisualClass(category: Product["category"]) {
  switch (category) {
    case "Energia Solar":
      return "store-product-visual-solar";
    case "Elétrica":
      return "store-product-visual-home";
    case "Iluminação":
      return "store-product-visual-tech";
    case "Bombas":
      return "store-product-visual-kit";
    case "Serviços":
      return "store-product-visual-service";
    default:
      return "store-product-visual-accessories";
  }
}

function formatPrice(value: number) {
  return value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="store-product-card">
      <div className={`store-product-visual ${productVisualClass(product.category)}`}>
        <span className="store-product-category">{product.category}</span>
        <button type="button" aria-label="Favoritar">
          <Heart className="h-5 w-5" />
        </button>
        <img
          className="store-product-photo"
          src={imageFor(product.image)}
          alt={product.name}
          loading="lazy"
        />
      </div>

      <div className="store-product-body">
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <div className="store-product-price-row">
          <strong>R$ {formatPrice(product.price)}</strong>
          <span>{product.stock} em estoque</span>
        </div>
        <div className="store-product-actions">
          <Button className="store-buy-button">
            <ShoppingCart className="h-4 w-4" />
            Comprar
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="store-home-button"
            aria-label="Ver produto"
          >
            <Home className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </article>
  );
}
