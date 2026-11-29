"use client";
import { useState } from "react";

export function useGallery<T>(items: readonly T[], initialIndex = 0) {
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);

  const safeIndex =
    items.length === 0 ? 0 : Math.min(selectedIndex, items.length - 1);

  const activeItem = items[safeIndex];

  const select = (index: number) => {
    if (index >= 0 && index < items.length) setSelectedIndex(index);
  };

  return {
    selectedIndex: safeIndex,
    activeItem,
    select,
    isSelected: (index: number) => index === safeIndex,
  };
}
