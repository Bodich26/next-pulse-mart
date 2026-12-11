"use client";

import { Button } from "@/shared";
import { Trash2 } from "lucide-react";

type RemoveFromCartButtonProps = {
  productId: string;
  productTitle: string;
  onRemove: (productId: string) => void;
};

export const RemoveFromCart = ({
  productId,
  productTitle,
  onRemove,
}: RemoveFromCartButtonProps) => {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      onClick={() => onRemove(productId)}
      aria-label={`Remove ${productTitle}`}
      className="h-auto w-auto p-0 text-muted-foreground transition-colors hover:bg-transparent hover:text-destructive"
    >
      <Trash2 className="h-3.5 w-3.5" />
    </Button>
  );
};
