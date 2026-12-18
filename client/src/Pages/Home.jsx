import React, { useEffect, useMemo, useState } from 'react';
import Card from '../components/Card';
import Loader from '../components/Loader';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://vendhan-photos-generator.onrender.com';

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
    <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path d="m16 16 4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [allPosts, setAllPosts] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/v1/post`, {
          headers: { 'Content-Type': 'application/json' },
        });
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Unable to load the gallery');
        }

        setAllPosts(Array.isArray(result.data) ? result.data.reverse() : []);
      } catch (err) {
        setError(err.message || 'Unable to load the gallery');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const filteredPosts = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    if (!query) return allPosts;

    return allPosts.filter(
      ({ name = '', prompt = '' }) =>
        name.toLowerCase().includes(query) || prompt.toLowerCase().includes(query),
    );
  }, [allPosts, searchText]);

  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:px-12 lg:pb-28">
      <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
        <div className="max-w-4xl">
          <div className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-[#d8ff3e]">
            <span className="h-px w-8 bg-[#d8ff3e]" />
            Curated by imagination
          </div>
          <h1 className="text-[clamp(3.25rem,8vw,7.5rem)] font-medium leading-[0.88] tracking-[-0.065em] text-[#f7f5ef]">
            Ideas, made
            <span className="block font-serif italic text-[#d8ff3e]">visible.</span>
          </h1>
        </div>
        <p className="max-w-sm text-base leading-7 text-white/55 lg:pb-2">
          Discover extraordinary worlds created by the community, then turn your own imagination into an image.
        </p>
      </div>

      <div className="mt-16 flex flex-col gap-5 border-y border-white/[0.08] py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 text-sm text-white/45">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d8ff3e] opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d8ff3e]" />
          </span>
          {allPosts.length} creations in the collection
        </div>

        <label className="relative block w-full sm:w-[360px]">
          <span className="pointer-events-none absolute inset-y-0 left-4 grid place-items-center text-white/35">
            <SearchIcon />
          </span>
          <input
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Search the collection"
            className="h-12 w-full rounded-full border border-white/[0.09] bg-white/[0.035] pl-12 pr-5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#d8ff3e]/50 focus:bg-white/[0.055]"
          />
        </label>
      </div>

      <div className="mt-8">
        {loading ? (
          <div className="grid min-h-[340px] place-items-center">
            <Loader />
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-red-400/20 bg-red-400/[0.06] p-8 text-sm text-red-200">
            {error}
          </div>
        ) : filteredPosts.length > 0 ? (
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
            {filteredPosts.map((post) => (
              <Card key={post._id} {...post} />
            ))}
          </div>
        ) : (
          <div className="grid min-h-[300px] place-items-center rounded-[2rem] border border-white/[0.08] bg-white/[0.025] text-center">
            <div>
              <p className="text-lg font-medium text-white">No creations found</p>
              <p className="mt-2 text-sm text-white/45">Try another artist, style, or keyword.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Home;
