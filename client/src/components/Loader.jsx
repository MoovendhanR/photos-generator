import React from 'react';

const Loader = ({ compact = false }) => (
  <div role="status" aria-label="Loading" className="flex items-center gap-3">
    <span className={`${compact ? 'h-4 w-4 border' : 'h-8 w-8 border-2'} animate-spin rounded-full border-[#d8ff3e]/25 border-t-[#d8ff3e]`} />
    {!compact && <span className="text-xs uppercase tracking-[0.18em] text-white/40">Loading</span>}
  </div>
);

export default Loader;
