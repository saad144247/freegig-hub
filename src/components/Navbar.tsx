import React from 'react';
import { useMarketplaceStore } from '../store/useMarketplaceStore';

export const Navbar: React.FC = () => {
  const role = useMarketplaceStore((s) => s.role);
  const setRole = useMarketplaceStore((s) => s.setRole);
  const savedCount = useMarketplaceStore((s) => s.savedJobIds.length);
  const proposalsCount = useMarketplaceStore((s) => s.proposals.length);
  const searchQuery = useMarketplaceStore((s) => s.filters.searchQuery);
  const setSearchQuery = useMarketplaceStore((s) => s.setSearchQuery);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-sky-400">
              FG
            </span>
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-900">FreeGig Hub</span>
              <p className="text-xs text-slate-500">Dynamic Freelance Marketplace</p>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
              Saved: {savedCount}
            </span>
            <span className="rounded-full bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-700">
              Proposals: {proposalsCount}
            </span>
          </div>
        </div>

        <div className="w-full lg:max-w-md">
          <label htmlFor="global-job-search" className="sr-only">
            Search jobs by title, skill, or client
          </label>
          <input
            id="global-job-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search gigs, React, FastAPI, clients..."
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
          <div className="hidden items-center gap-2 lg:flex">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              Saved: {savedCount}
            </span>
            <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
              Proposals: {proposalsCount}
            </span>
          </div>

          <div
            role="group"
            aria-label="Switch active role"
            className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1"
          >
            <button
              type="button"
              onClick={() => setRole('freelancer')}
              aria-pressed={role === 'freelancer'}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                role === 'freelancer'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Freelancer Mode
            </button>
            <button
              type="button"
              onClick={() => setRole('client')}
              aria-pressed={role === 'client'}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                role === 'client'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Client Mode
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};