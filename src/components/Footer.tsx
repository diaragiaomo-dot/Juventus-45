import { Instagram, Twitter, Youtube, Facebook } from 'lucide-react';
import { JJLogo } from './Icons';

export function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8 border-t-[6px] border-[#b09551]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
          {/* Logo & Info */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-start gap-4 mb-6">
              <JJLogo className="w-10 h-14" />
              <div>
                <h3 className="text-xl font-bold">Portale Juventus</h3>
                <p className="text-xs text-gray-400 mt-1">Notizie, analisi e passione bianconera.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span>Seguici su</span>
              <a href="#" className="text-white hover:text-[#b09551]"><Instagram size={16} /></a>
              <a href="#" className="text-white hover:text-[#b09551]"><Twitter size={16} /></a>
              <a href="#" className="text-white hover:text-[#b09551]"><Youtube size={16} /></a>
              <a href="#" className="text-white hover:text-[#b09551]"><Facebook size={16} /></a>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Menu</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li><a href="#" className="hover:text-[#b09551]">Home</a></li>
              <li><a href="#" className="hover:text-[#b09551]">Ultime Notizie</a></li>
              <li><a href="#" className="hover:text-[#b09551]">Calciomercato</a></li>
              <li><a href="#" className="hover:text-[#b09551]">Partite</a></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Approfondimenti</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li><a href="#" className="hover:text-[#b09551]">Formazione</a></li>
              <li><a href="#" className="hover:text-[#b09551]">Editoriali</a></li>
              <li><a href="#" className="hover:text-[#b09551]">Rubriche</a></li>
              <li><a href="#" className="hover:text-[#b09551]">Archivio</a></li>
            </ul>
          </div>

          {/* Links 3 */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Info</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li><a href="#" className="hover:text-[#b09551]">Contatti</a></li>
              <li><a href="#" className="hover:text-[#b09551]">Chi Siamo</a></li>
              <li><a href="#" className="hover:text-[#b09551]">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#b09551]">Cookie Policy</a></li>
            </ul>
          </div>

          {/* Newsletter & Graphic */}
          <div className="col-span-1 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Iscriviti alla Newsletter</h4>
              <p className="text-xs text-gray-400 mb-4">Resta aggiornato su tutte le notizie della Juventus.</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="La tua email" 
                  className="bg-transparent border border-gray-700 text-sm px-4 py-2 w-full focus:outline-none focus:border-[#b09551]"
                />
                <button className="bg-[#b09551] text-black font-bold text-sm px-4 py-2 hover:bg-opacity-90 transition-colors">
                  ISCRIVITI
                </button>
              </div>
            </div>
            
            <div className="mt-8 flex flex-col items-end opacity-50">
               <JJLogo className="w-16 h-20 text-[#b09551]" />
               <span className="text-[#b09551] text-xl font-serif italic mt-2">FINO ALLA FINE</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
          © 2024 Portale Juventus - Tutti i diritti riservati
        </div>
      </div>
    </footer>
  );
}
