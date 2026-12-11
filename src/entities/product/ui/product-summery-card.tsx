import Link from "next/link";
import Image from "next/image";
import { ProductSummaryCardProps } from "../model/product-type";

export const ProductSummaryCard = ({
  product,
  quantity,
}: ProductSummaryCardProps) => {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex items-start gap-3 text-left"
    >
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border bg-muted text-[10px] font-medium text-muted-foreground transition-colors group-hover:border-ring">
        {product.image ? (
          // При необходимости замени на next/image с настроенным доменом
          <Image
            src={product.image}
            alt={product.title}
            className="h-full w-full rounded-2xl object-cover"
          />
        ) : (
          "Img"
        )}
      </div>

      <div>
        <span className="text-[11px] text-muted-foreground">
          {product.sku} · Qty: {quantity}
        </span>
        <p className="mt-0.5 font-semibold text-foreground transition-colors group-hover:text-primary">
          {product.title}
        </p>
      </div>
    </Link>
  );
};
