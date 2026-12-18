import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import AllRoutes from './Pages/AllRoutes';

const SparkleIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
    <path
      d="M12 2.8c.35 4.25 2.95 6.85 7.2 7.2-4.25.35-6.85 2.95-7.2 7.2-.35-4.25-2.95-6.85-7.2-7.2 4.25-.35 6.85-2.95 7.2-7.2Z"
      fill="currentColor"
    />
    <path d="M19 16.5c.14 1.7 1.2 2.76 2.9 2.9-1.7.14-2.76 1.2-2.9 2.9-.14-1.7-1.2-2.76-2.9-2.9 1.7-.14 2.76-1.2 2.9-2.9Z" fill="currentColor" />
  </svg>
);

function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#08090d] text-[#f7f5ef]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#08090d]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link to="/" className="group flex items-center gap-3" aria-label="Luma Studio home">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#d8ff3e] text-[#08090d] transition-transform duration-300 group-hover:rotate-12">
              <SparkleIcon />
            </span>
            <span className="text-[15px] font-semibold tracking-[0.18em] text-white">LUMA STUDIO</span>
          </Link>

          <nav className="flex items-center gap-2 sm:gap-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `hidden text-sm transition-colors sm:block ${isActive ? 'text-white' : 'text-white/55 hover:text-white'}`
              }
            >
              Explore
            </NavLink>
            <NavLink
              to="/create-post"
              className={({ isActive }) =>
                `rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-white text-[#08090d]'
                    : 'bg-[#d8ff3e] text-[#08090d] hover:bg-[#e5ff78] hover:shadow-[0_0_30px_rgba(216,255,62,.18)]'
                }`
              }
            >
              Create image
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="relative pt-[72px]">
        <div className="pointer-events-none absolute left-[-12rem] top-[-10rem] h-[28rem] w-[28rem] rounded-full bg-[#d8ff3e]/[0.035] blur-[90px]" />
        <AllRoutes />
      </main>
    </div>
  );
}

export default App;
