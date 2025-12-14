"use client";

import { Navbar } from "@/components/ui/navbar/navbar";
import { Footer } from "@/components/ui/footer/footer";

export default function About() {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 p-10">
        <h1 className="text-4xl font-bold mb-4">О нас</h1>
        <p className="text-gray-700 mb-2">
          Добро пожаловать на наш сайт! Здесь вы можете просматривать фильмы и сериалы.
        </p>
        <p className="text-gray-700">
          Мы создаём удобный онлайн-кинотеатр с современным интерфейсом и Tailwind CSS + ShadCN UI.
        </p>
      </main>
      <Footer />
    </div>
  );
}
