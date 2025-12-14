"use client";

import { Navbar } from "@/components/ui/navbar/navbar";
import { Footer } from "@/components/ui/footer/footer";

export default function Contact() {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 p-10">
        <h1 className="text-4xl font-bold mb-4">Контакты</h1>
        <p className="text-gray-700 mb-2">Свяжитесь с нами через форму или по электронной почте.</p>
        <form className="max-w-md bg-white p-6 rounded shadow-md">
          <label className="block mb-2 font-semibold">Имя</label>
          <input className="w-full p-2 border border-gray-300 rounded mb-4" type="text" placeholder="Ваше имя" />
          
          <label className="block mb-2 font-semibold">Email</label>
          <input className="w-full p-2 border border-gray-300 rounded mb-4" type="email" placeholder="example@mail.com" />
          
          <label className="block mb-2 font-semibold">Сообщение</label>
          <textarea className="w-full p-2 border border-gray-300 rounded mb-4" placeholder="Ваше сообщение" rows={4}></textarea>
          
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Отправить</button>
        </form>
      </main>
      <Footer />
    </div>
  );
}
