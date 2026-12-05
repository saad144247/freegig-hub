import React from 'react';
import { useMarketplaceStore } from '../store/useMarketplaceStore';
import { JobListing } from '../types/marketplace';

interface JobCardProps {
  job: JobListing;
}

export const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const isSaved = useMarketplaceStore((s) => s.savedJobIds.includes(job.id));
  const toggleSaveJob = useMarketplaceStore((s) => s.toggleSaveJob);
  const openProposalDrawer = useMarketplaceStore((s) => s.openProposalDrawer);
  const hasSubmitted = useMarketplaceStore((s) =>
    s.proposals.some((proposal) => proposal.jobId === job.id)
  );
  const role = useMarketplaceStore((s) => s.role);

  const formattedBudget =
    job.budgetType === 'hourly'
      ? `$${job.budgetAmount}/hr`
      : `$${job.budgetAmount.toLocaleString()} fixed`;

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
              {job.category}
            </span>
            <span>Posted {job.postedRelative}</span>
            <span>•</span>
            <span>
              {job.clientName} ({job.clientRating.toFixed(1)}★)
            </span>
          </div>
          <h3 className="mt-1.5 text-lg font-bold text-slate-900">{job.title}</h3>
        </div>

        <div className="flex items-center gap-2 self-start">
          <span className="rounded-lg bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700">
            {formattedBudget}
          </span>
          <button
            type="button"
            onClick={() => toggleSaveJob(job.id)}
            aria-pressed={isSaved}
            aria-label={isSaved ? `Unsave ${job.title}` : `Save ${job.title}`}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              isSaved
                ? 'border-amber-300 bg-amber-50 text-amber-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {isSaved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-600">{job.description}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {job.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <span>
            Level: <strong className="capitalize text-slate-700">{job.experienceLevel}</strong>
          </span>
          <span>Est.: {job.estimatedDuration}</span>
          <span>Proposals: {job.proposalsCount}</span>
        </div>

        {role === 'freelancer' ? (
          <button
            type="button"
            onClick={() => openProposalDrawer(job.id)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
              hasSubmitted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {hasSubmitted ? 'Proposal Sent • Submit Another' : 'Submit Proposal'}
          </button>
        ) : (
          <span className="text-xs font-medium text-slate-500">
            Viewing in Client Mode ({job.proposalsCount} active bids)
          </span>
        )}
      </div>
    </article>
  );
};