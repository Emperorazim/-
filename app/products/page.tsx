"use client";

import { Navbar } from "@/components/ui/navbar/navbar";
import { Footer } from "@/components/ui/footer/footer";
import { ProductCard } from "@/components/ui/movie-card/movie-card";

const products = [
  { title: "Inception", description: "Фантастический триллер Нолана", image: "https://picsum.photos/300/200?random=1" },
  { title: "Interstellar", description: "Эпическая космическая одиссея", image: "https://picsum.photos/300/200?random=2" },
  { title: "The Matrix", description: "Классика научной фантастики", image: "https://picsum.photos/300/200?random=3" },
  { title: "Avatar", description: "Фантастический мир Пандоры", image: "https://picsum.photos/300/200?random=4" },
  { title: "Titanic", description: "Легендарная история любви", image: "https://picsum.photos/300/200?random=5" },
  { title: "Joker", description: "Психологическая драма", image: "https://picsum.photos/300/200?random=6" },
];

export default function Products() {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 p-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.title} {...product} />
        ))}
      </main>
      <Footer />
    </div>
  );
}
