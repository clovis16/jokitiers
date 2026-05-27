import React from 'react';
import { GAMES_DATA } from '../gamesData';

interface PopulerSekarangProps {
  onSelectGame: (gameId: string) => void;
}

const GameCardBg = ({ id }: { id: string }) => {
  switch (id) {
    case 'free-fire':
      return (
        <div className="absolute inset-0 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #7c1f00 0%, #2a0a00 60%, #0d0000 100%)' }}>
          <div className="absolute -right-4 -top-4 w-36 h-36 rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #ff6a00 0%, transparent 70%)' }} />
          <div className="absolute left-1/2 bottom-6 -translate-x-1/2 opacity-[0.06]">
            <svg viewBox="0 0 100 100" className="w-28 h-28 text-orange-300" fill="currentColor">
              <path d="M50 5 L58 35 L90 35 L65 55 L75 85 L50 65 L25 85 L35 55 L10 35 L42 35 Z" />
            </svg>
          </div>
          <div className="absolute top-3 left-4 opacity-10">
            <svg viewBox="0 0 60 60" className="w-16 h-16 text-orange-200" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polygon points="30,5 55,50 5,50" />
            </svg>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-px opacity-30"
            style={{ background: 'linear-gradient(to right, transparent, #ff6a00, transparent)' }} />
        </div>
      );

    case 'pubg-mobile':
      return (
        <div className="absolute inset-0 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #2a1e00 0%, #1a1200 60%, #0c0900 100%)' }}>
          <div className="absolute -right-6 -top-6 w-40 h-40 opacity-15"
            style={{ background: 'radial-gradient(circle, #d4a000 0%, transparent 70%)' }} />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.05]">
            <svg viewBox="0 0 100 100" className="w-32 h-32 text-yellow-300" fill="currentColor">
              <circle cx="50" cy="50" r="45" />
              <rect x="30" y="30" width="40" height="40" rx="4" fill="black" />
              <circle cx="50" cy="50" r="12" />
            </svg>
          </div>
          <div className="absolute top-2 right-4 opacity-[0.08]">
            <svg viewBox="0 0 80 60" className="w-24 h-16 text-yellow-200" fill="currentColor">
              <rect x="0" y="20" width="80" height="20" rx="3" />
              <rect x="20" y="0" width="10" height="60" rx="2" />
              <circle cx="15" cy="30" r="8" />
              <circle cx="65" cy="30" r="8" />
            </svg>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-px opacity-25"
            style={{ background: 'linear-gradient(to right, transparent, #d4a000, transparent)' }} />
        </div>
      );

    case 'honor-of-kings':
      return (
        <div className="absolute inset-0 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #002233 0%, #001020 60%, #000810 100%)' }}>
          <div className="absolute -right-4 -top-4 w-36 h-36 opacity-15"
            style={{ background: 'radial-gradient(circle, #00d4ff 0%, transparent 70%)' }} />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.06]">
            <svg viewBox="0 0 100 100" className="w-28 h-28 text-cyan-300" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="50" cy="50" r="40" />
              <circle cx="50" cy="50" r="25" />
              <line x1="10" y1="50" x2="90" y2="50" />
              <line x1="50" y1="10" x2="50" y2="90" />
              <line x1="22" y1="22" x2="78" y2="78" />
              <line x1="78" y1="22" x2="22" y2="78" />
            </svg>
          </div>
          <div className="absolute top-2 left-4 opacity-[0.08]">
            <svg viewBox="0 0 60 60" className="w-14 h-14 text-cyan-200" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="30,5 55,20 55,40 30,55 5,40 5,20" />
            </svg>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-px opacity-25"
            style={{ background: 'linear-gradient(to right, transparent, #00d4ff, transparent)' }} />
        </div>
      );

    case 'mobile-legends':
      return (
        <div className="absolute inset-0 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #3d0000 0%, #1a0505 60%, #0c0000 100%)' }}>
          <div className="absolute -right-4 -top-4 w-36 h-36 opacity-15"
            style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)' }} />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.06]">
            <svg viewBox="0 0 100 100" className="w-28 h-28 text-amber-300" fill="currentColor">
              <polygon points="50,5 61,35 95,35 68,57 79,91 50,70 21,91 32,57 5,35 39,35" />
            </svg>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-px opacity-25"
            style={{ background: 'linear-gradient(to right, transparent, #f59e0b, transparent)' }} />
        </div>
      );

    case 'joki-rank':
      return (
        <div className="absolute inset-0 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #3d001a 0%, #1a0810 60%, #0c0008 100%)' }}>
          <div className="absolute -right-4 -top-4 w-36 h-36 opacity-15"
            style={{ background: 'radial-gradient(circle, #ef4444 0%, transparent 70%)' }} />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.06]">
            <svg viewBox="0 0 100 100" className="w-28 h-28 text-red-400" fill="currentColor">
              <path d="M50 5 L60 40 L95 40 L68 60 L80 95 L50 72 L20 95 L32 60 L5 40 L40 40 Z" />
            </svg>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-px opacity-25"
            style={{ background: 'linear-gradient(to right, transparent, #ef4444, transparent)' }} />
        </div>
      );

    case 'jasa-mabar':
      return (
        <div className="absolute inset-0 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #002240 0%, #001020 60%, #000810 100%)' }}>
          <div className="absolute -right-4 -top-4 w-36 h-36 opacity-15"
            style={{ background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)' }} />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.06]">
            <svg viewBox="0 0 100 100" className="w-28 h-28 text-sky-300" fill="none" stroke="currentColor" strokeWidth="3">
              <circle cx="50" cy="50" r="35" />
              <path d="M35 50 L50 30 L65 50 L50 70 Z" />
            </svg>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-px opacity-25"
            style={{ background: 'linear-gradient(to right, transparent, #38bdf8, transparent)' }} />
        </div>
      );

    default:
      return (
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, #1a1228 0%, #0c0716 100%)' }} />
      );
  }
};

export default function PopulerSekarang({ onSelectGame }: PopulerSekarangProps) {
  const popularGames = GAMES_DATA.filter(g => g.isHot);

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
          POPULER SEKARANG!
        </h2>
        <p className="text-xs sm:text-sm text-gray-400 font-medium">
          Beberapa pilihan produk dan layanan game teraktivitas tinggi saat ini.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        {popularGames.map((game) => (
          <div
            key={game.id}
            onClick={() => onSelectGame(game.id)}
            className="group rounded-xl overflow-hidden cursor-pointer border border-[#2d2146] hover:border-[#ef4444]/60 transition-all duration-300 shadow-lg hover:shadow-[0_8px_24px_rgba(239,68,68,0.15)] transform hover:-translate-y-1"
          >
            <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
              {game.bannerImage ? (
                <>
                  <img
                    src={game.bannerImage}
                    alt={game.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent pointer-events-none" />
                </>
              ) : (
                <>
                  <GameCardBg id={game.id} />
                  <div className="absolute inset-0 flex items-center justify-end pr-5 pointer-events-none select-none">
                    <span className="text-white/[0.04] text-8xl font-black uppercase">
                      {game.name.split(' ')[0]}
                    </span>
                  </div>
                </>
              )}
            </div>

            <div className="bg-[#ef4444] px-3 py-2.5 flex items-center justify-between gap-2">
              <span className="text-white font-black text-[11px] sm:text-xs uppercase leading-tight truncate">
                {game.name}
              </span>
              <span className="text-white/80 text-[9px] sm:text-[10px] font-bold uppercase shrink-0 tracking-wide">
                {game.developer}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
