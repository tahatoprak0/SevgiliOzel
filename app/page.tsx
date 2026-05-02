"use client";

import { useState, useEffect } from "react";
import LoveMessages from "../components/LoveMessages";
import Timeline from "../components/Timeline";

export default function Home() {
  // Zaman verilerini tutacağımız "State" (Durum) yapısı
  const [timeElapsed, setTimeElapsed] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Başlangıç tarihimiz: 1 Mayıs 2024
    const startDate = new Date("2024-05-01T00:00:00");

    const updateCounter = () => {
      const now = new Date();
      const difference = now.getTime() - startDate.getTime(); // İki tarih arasındaki fark (milisaniye) // İki tarih arasındaki fark (milisaniye)

      // Milisaniyeyi yıl, ay, gün, saat, dakika ve saniyeye çevirme matematiği
      const years = Math.floor(difference / (1000 * 60 * 60 * 24 * 365.25));
      const months = Math.floor((difference % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24 * 30.44));
      const days = Math.floor((difference % (1000 * 60 * 60 * 24 * 30.44)) / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      // Hesaplanan değerleri State'e kaydetme
      setTimeElapsed({ years, months, days, hours, minutes, seconds });
    };

    // Sayacı anında başlat ve her 1 saniyede (1000 ms) bir güncelle
    updateCounter();
    const intervalId = setInterval(updateCounter, 1000);

    // Kullanıcı sayfadan çıkarsa arkada boşuna çalışmasın diye sayacı temizle
    return () => clearInterval(intervalId);
  }, []);

  return (
    <main className="min-h-screen bg-pink-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl text-center border-t-4 border-pink-400">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
          Birlikte Geçen Mükemmel Zaman
        </h1>
        
        {/* Sayaç Kutuları */}
        <div className="flex flex-wrap gap-4 md:gap-8 justify-center text-pink-600">
          <div className="flex flex-col items-center w-16 md:w-20">
            <span className="text-4xl md:text-5xl font-black">{timeElapsed.years}</span>
            <span className="text-sm font-medium text-gray-500 uppercase tracking-widest mt-1">Yıl</span>
          </div>
          <div className="flex flex-col items-center w-16 md:w-20">
            <span className="text-4xl md:text-5xl font-black">{timeElapsed.months}</span>
            <span className="text-sm font-medium text-gray-500 uppercase tracking-widest mt-1">Ay</span>
          </div>
          <div className="flex flex-col items-center w-16 md:w-20">
            <span className="text-4xl md:text-5xl font-black">{timeElapsed.days}</span>
            <span className="text-sm font-medium text-gray-500 uppercase tracking-widest mt-1">Gün</span>
          </div>
          <div className="flex flex-col items-center w-16 md:w-20">
            <span className="text-4xl md:text-5xl font-black">{timeElapsed.hours}</span>
            <span className="text-sm font-medium text-gray-500 uppercase tracking-widest mt-1">Saat</span>
          </div>
          <div className="flex flex-col items-center w-16 md:w-20">
            <span className="text-4xl md:text-5xl font-black">{timeElapsed.minutes}</span>
            <span className="text-sm font-medium text-gray-500 uppercase tracking-widest mt-1">Dakika</span>
          </div>
          <div className="flex flex-col items-center w-16 md:w-20">
            <span className="text-4xl md:text-5xl font-black text-pink-400 animate-pulse">{timeElapsed.seconds}</span>
            <span className="text-sm font-medium text-gray-500 uppercase tracking-widest mt-1">Saniye</span>
          </div>
        </div>
      </div>
      <LoveMessages />
      <Timeline />
    </main>
  );
}