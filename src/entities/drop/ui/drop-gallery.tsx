"use client";
import { Button, useGallery } from "@/shared";
import Image from "next/image";
import { IDropGallery } from "../model/drop-type";

type Props = {
  imageGallery: IDropGallery[];
  dropTitle: string;
  dropImage: string;
};

export const DropGallery = ({ imageGallery, dropTitle, dropImage }: Props) => {
  const { activeItem, select, isSelected } = useGallery(imageGallery);

  return (
    <>
      <div className="mt-8">
        <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-2xl bg-muted border border-border/50">
          <Image
            src={activeItem?.image ?? dropImage}
            alt={`${dropTitle} — ${activeItem?.label ?? ""}`}
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      {/* Миниатюры ракурсов */}
      <div className="mt-4 grid grid-cols-4 gap-3">
        {imageGallery.map((view, idx) => {
          const active = isSelected(idx);
          return (
            <Button
              key={view.label}
              type="button"
              onClick={() => select(idx)}
              aria-pressed={active}
              className={`${
                active
                  ? "bg-primary text-primary-foreground shadow-2xs font-semibold"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              }`}
            >
              {view.label}
            </Button>
          );
        })}
      </div>
    </>
  );
};
