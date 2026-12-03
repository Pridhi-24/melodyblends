import React, { useState } from 'react';
import { Song } from '../types';
import { Play, Heart, Plus, Sparkles, Pause } from 'lucide-react';

interface SongCardProps {
  song: Song;
  isFavourite: boolean;
  onToggleFavourite: (songId: string) => void;
  onPlaySong: (song: Song) => void;
  onOpenPlaylistModal: (songId: string) => void;
  recommendationScore?: number;
  recommendationReason?: string;
  badgeText?: string;
  isCurrentlyPlaying?: boolean;
}

const BADGE_COLORS: Record<string, string> = {
  'Both Like': 'bg-emerald-600 text-white border-emerald-500',
  'From You': 'bg-indigo-600 text-white border-indigo-500',
  'From Them': 'bg-purple-600 text-white border-purple-500',
  'Recommended': 'bg-amber-600 text-black border-amber-500',
};

export const SongCard: React.FC<SongCardProps> = ({
  song,
  isFavourite,
  onToggleFavourite,
  onPlaySong,
  onOpenPlaylistModal,
  recommendationScore,
  recommendationReason,
  badgeText,
  isCurrentlyPlaying = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const artistName = song.artists?.name || 'Unknown Artist';
  const coverUrl = (!imgError && song.album_image_url) 
    ? song.album_image_url 
    : `https://api.dicebear.com/7.x/shapes/svg?seed=${song.id}&backgroundColor=6366f1`;

  const genreColors: Record<string, string> = {
    'Bollywood': 'text-rose-400 bg-rose-950/50 border-rose-900/50',
    'Punjabi': 'text-orange-400 bg-orange-950/50 border-orange-900/50',
    'Hip-Hop': 'text-amber-400 bg-amber-950/50 border-amber-900/50',
    'Pop': 'text-cyan-400 bg-cyan-950/50 border-cyan-900/50',
    'Rock': 'text-red-400 bg-red-950/50 border-red-900/50',
    'Classical': 'text-purple-400 bg-purple-950/50 border-purple-900/50',
    'Electronic': 'text-blue-400 bg-blue-950/50 border-blue-900/50',
    'Lo-fi': 'text-indigo-400 bg-indigo-950/50 border-indigo-900/50',
    'Indie': 'text-green-400 bg-green-950/50 border-green-900/50',
    'R&B': 'text-pink-400 bg-pink-950/50 border-pink-900/50',
  };

  const genreColor = genreColors[song.genre] || 'text-textSecondary bg-darkBg border-darkBorder';

  return (
    <div className={`card-hover group relative bg-darkCard rounded-2xl overflow-hidden flex flex-col border transition-all duration-300 ${
      isCurrentlyPlaying 
        ? 'border-brandPrimary/50 shadow-lg shadow-brandPrimary/10' 
        : 'border-darkBorder hover:border-brandPrimary/30'
    }`}>
      
      {/* ─── Cover Art ─── */}
      <div className="relative aspect-square overflow-hidden bg-darkBg">
        <img 
          src={coverUrl} 
          alt={song.title}
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
            isCurrentlyPlaying ? 'brightness-75' : ''
          }`}
        />
        
        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />

        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
          <button 
            onClick={() => onPlaySong(song)}
            className="p-4 rounded-full text-white shadow-2xl transform scale-75 group-hover:scale-100 transition-all duration-300 hover:scale-110"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
          >
            {isCurrentlyPlaying ? <Pause size={22} fill="white" /> : <Play size={22} fill="white" className="ml-0.5" />}
          </button>
        </div>

        {/* Currently Playing Indicator */}
        {isCurrentlyPlaying && (
          <div className="absolute bottom-2 left-0 right-0 flex justify-center">
            <div className="flex items-end gap-0.5 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full">
              {[4, 7, 5, 8, 4, 6].map((h, i) => (
                <div key={i} className="wave-bar bg-brandPrimary" style={{ height: `${h}px`, animationDelay: `${i * 0.1}s` }} />
              ))}
              <span className="text-[9px] text-brandPrimary font-bold ml-1.5 uppercase tracking-wider">Playing</span>
            </div>
          </div>
        )}

        {/* Badge */}
        {badgeText && (
          <span className={`absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full border ${BADGE_COLORS[badgeText] || 'bg-darkBorder text-textSecondary'}`}>
            {badgeText}
          </span>
        )}

        {/* Score Badge */}
        {recommendationScore !== undefined && (
          <span className="absolute top-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-600 text-black flex items-center gap-0.5 shadow">
            <Sparkles size={9} /> {recommendationScore}%
          </span>
        )}
      </div>

      {/* ─── Song Info ─── */}
      <div className="p-3 flex flex-col flex-1">
        <h4 className="font-bold text-textPrimary text-sm truncate leading-snug mb-0.5" title={song.title}>
          {song.title}
        </h4>
        <p className="text-textSecondary text-xs truncate mb-2">{artistName}</p>

        {/* Genre + Mood Tags */}
        <div className="flex flex-wrap gap-1 mb-2">
          <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full border ${genreColor}`}>
            {song.genre}
          </span>
          <span className="text-[9px] uppercase font-bold bg-darkBg/70 text-textSecondary border border-darkBorder px-2 py-0.5 rounded-full">
            {song.mood}
          </span>
          <span className="text-[9px] font-bold text-textSecondary">
            {song.release_year}
          </span>
        </div>

        {/* Recommendation Reason */}
        {recommendationReason && (
          <p className="text-[10px] italic text-textSecondary mb-2 leading-relaxed bg-darkBg/50 p-2 rounded-lg border border-darkBorder/50 line-clamp-2">
            {recommendationReason}
          </p>
        )}

        {/* ─── Action Buttons ─── */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-darkBorder/40">
          <div className="flex gap-1.5">
            <button
              onClick={() => onToggleFavourite(song.id)}
              className={`p-1.5 rounded-lg border transition-all duration-200 ${
                isFavourite
                  ? 'border-red-500/50 bg-red-950/50 text-red-400 hover:bg-red-900/50 scale-110'
                  : 'border-darkBorder bg-darkBg/50 text-textSecondary hover:text-red-400 hover:border-red-500/30'
              }`}
              title={isFavourite ? 'Remove from Favorites' : 'Add to Favorites'}
            >
              <Heart size={13} fill={isFavourite ? 'currentColor' : 'none'} />
            </button>

            <button
              onClick={() => onOpenPlaylistModal(song.id)}
              className="p-1.5 rounded-lg border border-darkBorder bg-darkBg/50 text-textSecondary hover:text-textPrimary hover:bg-darkBorder transition duration-200"
              title="Add to Playlist"
            >
              <Plus size={13} />
            </button>
          </div>

          <button
            onClick={() => onPlaySong(song)}
            className="flex items-center gap-1.5 text-[10px] font-bold text-white px-2.5 py-1.5 rounded-lg transition-all duration-200 hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
          >
            <Play size={10} fill="white" /> Play
          </button>
        </div>
      </div>
    </div>
  );
};
