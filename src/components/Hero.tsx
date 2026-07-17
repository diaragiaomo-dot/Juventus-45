import { ChevronRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative w-full h-[500px] md:h-[600px] bg-black overflow-hidden">
      {/* Background Image - Using a football celebration or stadium placeholder */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60 md:opacity-80"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1518605368461-1e12962214fa?q=80&w=2070&auto=format&fit=crop')" }}
      >
        {/* Add gradient overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-4 md:px-8 h-full flex flex-col justify-center">
        <div className="max-w-3xl">
          <span className="text-[#b09551] font-bold tracking-widest text-sm mb-4 block">
            PRIMO PIANO
          </span>
          <h2 className="text-white text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight mb-6 uppercase">
            JUVENTUS, CUORE E CARATTERE: <br /> VITTORIA CHE VALE ORO
          </h2>
          <p className="text-gray-200 text-lg md:text-xl font-medium mb-8 max-w-2xl leading-relaxed">
            I bianconeri superano l'avversario con una prestazione di grande maturità. Decisive le reti di Vlahovic e Chiesa.
          </p>
          <button className="bg-[#b09551] text-black font-bold text-sm px-6 py-3 flex items-center gap-2 hover:bg-opacity-90 transition-all uppercase tracking-wide">
            Leggi l'articolo
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
        <button className="w-2 h-2 rounded-full bg-white opacity-50"></button>
        <button className="w-2 h-2 rounded-full bg-white opacity-50"></button>
        <button className="w-2 h-2 rounded-full bg-white opacity-50"></button>
        <button className="w-3 h-3 rounded-full bg-[#b09551]"></button>
        <button className="w-2 h-2 rounded-full bg-white opacity-50"></button>
      </div>
    </section>
  );
}
