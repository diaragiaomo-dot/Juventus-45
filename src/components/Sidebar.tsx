import { ChevronRight } from 'lucide-react';
import { standings, matches } from '../data';

export function Sidebar() {
  return (
    <aside className="flex flex-col gap-8">
      {/* Classifica */}
      <div className="bg-white border border-gray-200">
        <div className="bg-black text-white px-4 py-3 flex justify-between items-center">
          <h3 className="font-bold text-sm tracking-widest">CLASSIFICA</h3>
          <span className="text-xs text-gray-400 flex items-center gap-1 cursor-pointer hover:text-white">
            SERIE A <ChevronRight size={14} />
          </span>
        </div>
        <div className="p-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-500 border-b border-gray-100 text-xs">
                <th className="pb-2 font-medium text-left w-10">POS</th>
                <th className="pb-2 font-medium text-left">SQUADRA</th>
                <th className="pb-2 font-medium text-right w-10">PT</th>
                <th className="pb-2 font-medium text-right w-10">G</th>
              </tr>
            </thead>
            <tbody>
              {standings.map((row) => (
                <tr key={row.pos} className={`border-b border-gray-100 last:border-0 ${row.team === 'JUVENTUS' ? 'bg-[#f4f1e9] font-bold' : ''}`}>
                  <td className="py-3 text-left">{row.pos}</td>
                  <td className="py-3 flex items-center gap-3">
                    <img src={row.logo} alt={row.team} className="w-5 h-5 object-contain" />
                    {row.team}
                  </td>
                  <td className="py-3 text-right">{row.points}</td>
                  <td className="py-3 text-right text-gray-500">{row.played}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="w-full mt-4 py-2 border border-gray-300 text-xs font-bold text-black flex items-center justify-center gap-1 hover:bg-gray-50 transition-colors">
            VEDI CLASSIFICA COMPLETA <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Prossime Partite */}
      <div className="bg-white border border-gray-200">
        <div className="px-4 py-3 border-b border-gray-200 flex items-center gap-2">
           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-gray-600"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
           <h3 className="font-bold text-sm tracking-widest">PROSSIME PARTITE</h3>
        </div>
        <div className="p-4 flex flex-col gap-4">
          {matches.map((match) => (
            <div key={match.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
              <div className="flex items-center gap-3 w-1/3 justify-end">
                 <span className="text-xs font-bold text-right leading-tight">{match.homeTeam}</span>
                 <img src={match.homeLogo} alt={match.homeTeam} className="w-6 h-6 object-contain" />
              </div>
              <div className="flex flex-col items-center w-1/3">
                 <span className="text-[10px] text-gray-500 font-bold">{match.date}</span>
                 <span className="text-xs font-bold">{match.time}</span>
              </div>
              <div className="flex items-center gap-3 w-1/3 justify-start">
                 <img src={match.awayLogo} alt={match.awayTeam} className="w-6 h-6 object-contain" />
                 <span className="text-xs font-bold leading-tight">{match.awayTeam}</span>
              </div>
            </div>
          ))}
          <button className="w-full mt-2 py-2 border border-gray-300 text-xs font-bold text-black flex items-center justify-center gap-1 hover:bg-gray-50 transition-colors">
            CALENDARIO COMPLETO <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Sondaggio Tifosi */}
      <div className="bg-white border border-gray-200">
        <div className="px-4 py-3 border-b border-gray-200 flex items-center gap-2">
           <div className="w-4 h-4 bg-[#b09551] flex items-center justify-center rounded-sm">
             <span className="text-black text-[10px] font-bold">?</span>
           </div>
           <h3 className="font-bold text-sm tracking-widest">SONDAGGIO TIFOSI</h3>
        </div>
        <div className="p-4">
          <h4 className="font-bold text-sm mb-4">Chi è stato il migliore in campo?</h4>
          <div className="flex flex-col gap-3 text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="motm" className="w-4 h-4 text-[#b09551] focus:ring-[#b09551]" />
              Vlahovic
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="motm" className="w-4 h-4 text-[#b09551] focus:ring-[#b09551]" />
              Chiesa
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="motm" className="w-4 h-4 text-[#b09551] focus:ring-[#b09551]" />
              Locatelli
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="motm" className="w-4 h-4 text-[#b09551] focus:ring-[#b09551]" />
              Altro
            </label>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <button className="bg-black text-white font-bold text-xs px-6 py-2 hover:bg-gray-800 transition-colors">
              VOTA
            </button>
            <a href="#" className="text-xs text-gray-500 hover:text-black underline decoration-gray-300 underline-offset-4">VEDI RISULTATI</a>
          </div>
        </div>
      </div>
    </aside>
  );
}
