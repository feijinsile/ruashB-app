import React from 'react';
import { TrendingUp, Info } from 'lucide-react';

export default function SkinCard({ name, image, price, float, stickers = [], isStatTrak, onClick }) {
    // Determine gradient based on rarity (simplified)
    const rarityColor = name.includes('Dragon Lore') || name.includes('Howl')
        ? 'border-red-500/50 shadow-[0_0_15px_-5px_rgba(239,68,68,0.3)]'
        : 'border-white/10 hover:border-rushb-gold/50';

    return (
        <div
            onClick={onClick}
            className={`relative bg-gradient-to-br from-gray-900 to-black border ${rarityColor} rounded-xl p-3 active:scale-95 transition-all duration-200 group overflow-hidden`}
        >
            {/* StatTrak Badge */}
            {isStatTrak && (
                <div className="absolute top-0 left-0 bg-orange-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-br-lg z-10">
                    ST™
                </div>
            )}

            {/* Float Indicator */}
            <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm px-1.5 py-0.5 rounded text-[10px] text-gray-300">
                <Info className="w-3 h-3 text-blue-400" />
                <span>{float}</span>
            </div>

            {/* Image */}
            <div className="mt-2 mb-2 w-full aspect-[4/3] flex items-center justify-center relative z-0">
                <div className="absolute inset-0 bg-radial-gradient from-rushb-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <img src={image} alt={name} className="w-full h-full object-contain drop-shadow-lg group-hover:scale-110 transition-transform duration-300" />
            </div>

            {/* Stickers */}
            {stickers.length > 0 && (
                <div className="flex -space-x-1 mb-2">
                    {stickers.map((s, i) => (
                        <img key={i} src={s} alt="sticker" className="w-5 h-5 rounded-full border border-black bg-gray-800" />
                    ))}
                </div>
            )}

            {/* Info */}
            <h3 className="text-sm font-bold text-gray-200 line-clamp-1 group-hover:text-rushb-gold transition-colors">{name}</h3>
            <div className="flex justify-between items-end mt-1">
                <div className="text-lg font-bold text-white font-mono">
                    <span className="text-xs text-rushb-gold align-top mr-0.5">¥</span>
                    {price.toLocaleString()}
                </div>
                <div className="flex items-center text-[10px] text-green-400">
                    <TrendingUp className="w-3 h-3 mr-0.5" />
                    1.2%
                </div>
            </div>
        </div>
    );
}
