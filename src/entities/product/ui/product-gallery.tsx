"use client";
import Image from "next/image";
import { useGallery } from "@/shared";
import { IProductGallery } from "../model/product-type";

interface ProductGalleryProps {
  productTitle: string;
  productImage: string;
  imageGallery: IProductGallery[];
}

export function ProductGallery({
  productTitle,
  productImage,
  imageGallery,
}: ProductGalleryProps) {
  const { activeItem, select, isSelected } = useGallery(imageGallery);

  return (
    <div className="space-y-4 lg:col-span-7">
      <figure className="relative aspect-square w-full overflow-hidden rounded-3xl bg-card text-card-foreground shadow-sm border border-border">
        <Image
          src={activeItem?.image ?? productImage}
          alt={`${productTitle} —  ${activeItem?.label ?? ""}`}
          fill
          sizes="(max-width: 1024px) 100vw, 58vw"
          loading="eager"
          className="object-cover transition-transform duration-300"
        />

        <figcaption className="sr-only">
          {productTitle} — view {activeItem?.label}
        </figcaption>
      </figure>

      {/* Сетка миниатюр */}
      <div className="grid grid-cols-4 gap-4">
        {imageGallery.map((view, idx) => {
          const active = isSelected(idx);
          return (
            <button
              key={view.label}
              type="button"
              onClick={() => select(idx)}
              aria-pressed={active}
              className={`relative aspect-square overflow-hidden rounded-2xl bg-card text-card-foreground shadow-2xs border transition-all focus:outline-none ${
                active
                  ? "border-primary ring-2 ring-primary/30"
                  : "border-border hover:border-primary/60"
              }`}
            >
              <Image
                src={view.image}
                alt={`${productTitle} —  ${view.label ?? ""}`}
                fill
                sizes="(max-width: 1024px) 25vw, 15vw"
                className="object-cover"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
