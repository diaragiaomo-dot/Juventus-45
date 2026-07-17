import { Search, Instagram, Twitter, Youtube, Facebook } from 'lucide-react';
import { JJLogo } from './Icons';

export function Header() {
  return (
    <header className="bg-black text-white border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <JJLogo className="w-8 h-12 text-white" />
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold tracking-tight leading-none">Portale Juventus</h1>
            <span className="text-[10px] text-[#b09551] uppercase font-semibold tracking-wider mt-1">
              Notizie, analisi e passione bianconera
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold tracking-wide">
          <a href="#" className="text-[#b09551] border-b-2 border-[#b09551] pb-1">Home</a>
          <a href="#" className="hover:text-[#b09551] transition-colors pb-1">Ultime Notizie</a>
          <a href="#" className="hover:text-[#b09551] transition-colors pb-1">Calciomercato</a>
          <a href="#" className="hover:text-[#b09551] transition-colors pb-1">Partite</a>
          <a href="#" className="hover:text-[#b09551] transition-colors pb-1">Formazione</a>
          <a href="#" className="hover:text-[#b09551] transition-colors pb-1">Editoriali</a>
          <a href="#" className="hover:text-[#b09551] transition-colors pb-1">Contatti</a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-5">
          <button className="hover:text-[#b09551] transition-colors">
            <Search size={20} />
          </button>
          <div className="hidden md:flex items-center gap-4 border-l border-gray-700 pl-5">
            <a href="#" className="hover:text-[#b09551] transition-colors"><Instagram size={18} /></a>
            <a href="#" className="hover:text-[#b09551] transition-colors"><Twitter size={18} /></a>
            <a href="#" className="hover:text-[#b09551] transition-colors"><Youtube size={18} /></a>
            <a href="#" className="hover:text-[#b09551] transition-colors"><Facebook size={18} /></a>
          </div>
        </div>
      </div>
    </header>
  );
}
