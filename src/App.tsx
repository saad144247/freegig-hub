import React, { useMemo } from 'react';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { FilterSidebar } from './components/FilterSidebar';
import { JobCard } from './components/JobCard';
import { Navbar } from './components/Navbar';
import { ProposalDrawer } from './components/ProposalDrawer';
import { getFilteredJobs, useMarketplaceStore } from './store/useMarketplaceStore';

export const App: React.FC = () => {
  const jobs = useMarketplaceStore((s) => s.jobs);
  const filters = useMarketplaceStore((s) => s.filters);
  const savedJobIds = useMarketplaceStore((s) => s.savedJobIds);
  const resetFilters = useMarketplaceStore((s) => s.resetFilters);

  const filteredJobs = useMemo(
    () => getFilteredJobs(jobs, filters, savedJobIds),
    [jobs, filters, savedJobIds]
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <FilterSidebar />

          <div className="min-w-0 flex-1 space-y-6">
            <AnalyticsDashboard />

            <section aria-label="Available freelance gigs" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h1 className="text-xl font-bold text-slate-900">
                  Open Freelance Gigs ({filteredJobs.length})
                </h1>
                {(filters.searchQuery ||
                  filters.budgetTypes.length > 0 ||
                  filters.selectedSkills.length > 0 ||
                  filters.experienceLevels.length > 0 ||
                  filters.onlySaved) && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Clear Active Filters
                  </button>
                )}
              </div>

              {filteredJobs.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
                  <p className="text-sm font-semibold text-slate-800">
                    No matching freelance gigs found.
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Try adjusting your search keywords, budget range, or skill filters.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredJobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      <ProposalDrawer />
    </div>
  );
};

export default App;