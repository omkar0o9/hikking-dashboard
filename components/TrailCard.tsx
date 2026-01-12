
import React from 'react';
import { Trail } from '../types';

interface TrailCardProps {
  trail: Trail;
  onFavoriteToggle?: (id: string) => void;
  isFavorite?: boolean;
}

const TrailCard: React.FC<TrailCardProps> = ({ trail, onFavoriteToggle, isFavorite }) => {
  return (
    <div className="relative group overflow-hidden rounded-2xl shadow-2xl bg-slate-800 w-full mb-6">
      {/* Top Left Tags */}
      <div className="absolute top-4 left-4 z-10 flex gap-2">
        {trail.tag && (
          <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${
            trail.tag.includes('AI') ? 'bg-primary/90 text-background-dark' : 'bg-blue-500/90 text-white'
          }`}>
            {trail.tag}
          </span>
        )}
      </div>

      {/* Top Right Heart Button */}
      <div className="absolute top-4 right-4 z-10">
        <button 
          onClick={() => onFavoriteToggle?.(trail.id)}
          className="size-8 rounded-full glass-card flex items-center justify-center text-white transition-transform active:scale-90"
        >
          <span className={`material-symbols-outlined text-[20px] ${isFavorite ? 'fill-current text-red-500' : ''}`}>
            favorite
          </span>
        </button>
      </div>

      {/* Background Image */}
      <div 
        className="w-full aspect-[4/5] bg-center bg-cover" 
        style={{ backgroundImage: `url("${trail.imageUrl}")` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent" />

      {/* Info Card Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="glass-card rounded-xl p-4 border border-white/10">
          <div className="flex justify-between items-start mb-1">
            <h3 className="text-white text-xl font-bold line-clamp-1">{trail.name}</h3>
            <div className="flex items-center text-primary shrink-0">
              <span className="material-symbols-outlined text-[18px] fill-current">star</span>
              <span className="text-sm font-bold ml-1">{trail.rating}</span>
            </div>
          </div>
          <p className="text-white/70 text-sm mb-3 line-clamp-1">{trail.location}</p>
          
          <div className="flex items-center justify-between">
            <div className="flex gap-4">
              <div className="flex flex-col">
                <span className="text-white/50 text-[10px] uppercase font-bold tracking-widest">Distance</span>
                <span className="text-white font-semibold whitespace-nowrap">{trail.distance}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white/50 text-[10px] uppercase font-bold tracking-widest">Elev. Gain</span>
                <span className="text-white font-semibold whitespace-nowrap">{trail.elevationGain}</span>
              </div>
            </div>
            
            <button className="bg-primary text-background-dark px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-1 active:scale-95 transition-transform">
              <span>Navigate</span>
              <span className="material-symbols-outlined text-[18px]">near_me</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrailCard;
