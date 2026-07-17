import { ChevronRight } from 'lucide-react';
import { newsItems, marketItems } from '../data';

export function NewsGrid() {
  return (
    <section>
      <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-6">
        <h2 className="text-xl font-bold tracking-tight">ULTIME NOTIZIE</h2>
        <a href="#" className="text-xs font-bold flex items-center gap-1 hover:text-[#b09551] transition-colors">
          VEDI TUTTE <ChevronRight size={14} />
        </a>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {newsItems.map((item) => (
          <article key={item.id} className="group cursor-pointer">
            <div className="aspect-[4/3] overflow-hidden mb-3 bg-gray-100">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex items-center justify-between text-[10px] font-bold text-gray-500 mb-2 uppercase">
              <span className="text-[#b09551]">{item.category}</span>
              <span>{item.time}</span>
            </div>
            <h3 className="font-bold text-[15px] leading-tight mb-2 group-hover:text-[#b09551] transition-colors">
              {item.title}
            </h3>
            <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
              {item.excerpt}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function MarketGrid() {
  return (
    <section className="mt-12">
      <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-6">
        <h2 className="text-xl font-bold tracking-tight">CALCIOMERCATO</h2>
        <a href="#" className="text-xs font-bold flex items-center gap-1 hover:text-[#b09551] transition-colors">
          VEDI TUTTI <ChevronRight size={14} />
        </a>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {marketItems.map((item) => (
          <article key={item.id} className="group cursor-pointer flex gap-4 bg-white p-3 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-24 h-24 shrink-0 overflow-hidden bg-gray-100">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col flex-1">
              <div className="flex items-center justify-between text-[10px] font-bold text-gray-500 mb-1 uppercase">
                <span className="text-[#b09551]">{item.category}</span>
                <span>{item.time}</span>
              </div>
              <h3 className="font-bold text-sm leading-tight mb-1 group-hover:text-[#b09551] transition-colors flex justify-between items-start">
                {item.title}
                <ChevronRight size={16} className="text-gray-300 shrink-0 ml-1" />
              </h3>
              <p className="text-[11px] text-gray-600 line-clamp-2">
                {item.excerpt}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
