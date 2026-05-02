"use client";

import { useState } from "react";
// 1. JSON dosyamızı içeri aktarıyoruz
import contentData from "../data/content.json"; 

export default function LoveMessages() {
  // 2. Ekranda görünecek mesajın durumunu (state) tutuyoruz. Varsayılan bir metinle başlatıyoruz.
  const [currentMessage, setCurrentMessage] = useState("Sebeplerimi görmek için butona tıkla...");

  // 3. Butona tıklandığında çalışacak olan fonksiyon
  const handleRandomMessage = () => {
    // JSON içindeki mesajlar dizisini al
    const messagesArray = contentData.messages;
    
    // 0 ile dizinin uzunluğu arasında rastgele bir tam sayı (index) üret
    const randomIndex = Math.floor(Math.random() * messagesArray.length);
    
    // Rastgele seçilen mesajı State'e ata (ekran anında güncellenecek)
    setCurrentMessage(messagesArray[randomIndex]);
  };

  return (
    <div className="mt-12 flex flex-col items-center bg-white p-8 md:p-12 rounded-3xl shadow-lg border-t-4 border-rose-400 w-full max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Seni Seviyorum Çünkü...
      </h2>
      
      {/* Mesajın gösterileceği alan */}
      <div className="min-h-[100px] flex items-center justify-center text-center px-4 mb-8">
        <p className="text-lg md:text-xl text-rose-600 font-medium italic transition-all duration-500">
          "{currentMessage}"
        </p>
      </div>

      {/* Tetikleyici Buton */}
      <button 
        onClick={handleRandomMessage}
        className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 px-8 rounded-full shadow-md hover:shadow-lg transition-all transform hover:scale-105 active:scale-95"
      >
        Bir Sebep Daha Söyle
      </button>
    </div>
  );
}