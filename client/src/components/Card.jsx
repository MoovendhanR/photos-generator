import React from 'react';
import { downloadImage } from '../utils/index';

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
    <path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Card = ({ _id, name, prompt, photo }) => (
  <article className="group relative mb-5 break-inside-avoid overflow-hidden rounded-[1.35rem] bg-[#15161b]">
    <img className="w-full object-cover transition duration-700 group-hover:scale-[1.025]" src={photo} alt={prompt} loading="lazy" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
    <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
      <p className="line-clamp-2 text-sm leading-6 text-white/90">{prompt}</p>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#d8ff3e] text-xs font-bold text-[#08090d]">
            {name?.charAt(0)?.toUpperCase() || 'A'}
          </span>
          <span className="text-xs font-medium text-white/75">{name}</span>
        </div>
        <button
          type="button"
          onClick={() => downloadImage(_id, photo)}
          className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-black/25 text-white backdrop-blur-md transition hover:border-[#d8ff3e]/50 hover:text-[#d8ff3e]"
          aria-label={`Download image by ${name}`}
        >
          <DownloadIcon />
        </button>
      </div>
    </div>
  </article>
);

export default Card;
