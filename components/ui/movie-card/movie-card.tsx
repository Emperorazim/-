"use client";

import { Button } from "@/components/ui/button";

interface ProductCardProps {
  title: string;
  description: string;
  image: string;
}

export function ProductCard({ title, description, image }: ProductCardProps) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden max-w-xs">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="text-xl font-bold mb-2">{title}</h2>
        <p className="text-gray-600 mb-4">{description}</p>
        <Button onClick={() => alert(`Смотреть ${title}`)}>Смотреть</Button>
      </div>
    </div>
  );
}
