import contentData from "../data/content.json";

export default function Timeline() {
  // JSON dosyasındaki timeline dizisini bir değişkene atıyoruz
  const timelineEvents = contentData.timeline;

  return (
    <div className="mt-16 w-full max-w-3xl mx-auto px-4 mb-20">
      <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
        Bizim Hikayemiz
      </h2>
      
      {/* Çizelgenin solundaki dikey çizgi */}
      <div className="relative border-l-4 border-pink-300 ml-3 md:ml-6">
        
        {/* map() fonksiyonu ile dizideki her bir olayı dönüp ekrana basıyoruz */}
        {timelineEvents.map((event) => (
          <div key={event.id} className="mb-10 ml-6 md:ml-8 relative">
            
            {/* Çizgi üzerindeki yuvarlak nokta */}
            <span className="absolute flex items-center justify-center w-6 h-6 bg-pink-500 rounded-full -left-[39px] md:-left-[43px] ring-4 ring-pink-50"></span>
            
            {/* İçerik Kutusu */}
           <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow transform hover:-translate-y-1 duration-300">
  <h3 className="mb-1 text-xl font-bold text-gray-800">{event.title}</h3>
  <time className="block mb-3 text-sm font-bold leading-none text-pink-400">
    {event.date}
  </time>
  
  {/* 1. Paragraf burada açılıp, metin yazıldıktan sonra KAPANMALI */}
  <p className="text-base font-normal text-gray-600">
    {event.description}
  </p>
  
  {/* Eğer JSON'da bu olay için 'images' dizisi varsa ve içi boş değilse çalıştır */}
  {event.images && event.images.length > 0 && (
  <div className="mt-6 flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
    {/* images dizisi içinde dön ve her bir resmi ekrana bas */}
    {event.images.map((imgSrc, index) => (
      <div 
        key={index} 
        className="flex-none w-full md:w-[80%] h-64 md:h-80 bg-gray-50 rounded-xl border border-gray-200 p-2 snap-center"
      >
        <img 
          src={imgSrc} 
          alt={`${event.title} - Fotograf ${index + 1}`} 
          className="w-full h-full object-contain rounded-lg shadow-sm" 
        />
      </div>
    ))}
  </div>
)}
</div>
            </div>
         
        ))}

      </div>
    </div>
  );
}