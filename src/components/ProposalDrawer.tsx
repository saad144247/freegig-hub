import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ProposalFormValues, proposalSchema } from '../schemas/proposalSchema';
import { useMarketplaceStore } from '../store/useMarketplaceStore';

export const ProposalDrawer: React.FC = () => {
  const activeProposalJobId = useMarketplaceStore((s) => s.activeProposalJobId);
  const job = useMarketplaceStore((s) =>
    s.jobs.find((item) => item.id === s.activeProposalJobId)
  );
  const closeProposalDrawer = useMarketplaceStore((s) => s.closeProposalDrawer);
  const submitProposal = useMarketplaceStore((s) => s.submitProposal);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProposalFormValues>({
    resolver: zodResolver(proposalSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues: {
      proposedRate: 50,
      estimatedDays: 14,
      coverLetter: '',
      portfolioUrl: '',
    },
  });

  useEffect(() => {
    if (job) {
      reset({
        proposedRate: job.budgetAmount,
        estimatedDays: 14,
        coverLetter: '',
        portfolioUrl: '',
      });
    }
  }, [job, reset]);

  if (!activeProposalJobId || !job) {
    return null;
  }

  const onSubmit = (values: ProposalFormValues) => {
    submitProposal(job.id, {
      proposedRate: values.proposedRate,
      estimatedDays: values.estimatedDays,
      coverLetter: values.coverLetter,
      portfolioUrl: values.portfolioUrl,
    });
    reset();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="proposal-drawer-title"
    >
      <div className="flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto bg-white p-6 shadow-xl">
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">
                Submit Proposal
              </p>
              <h2 id="proposal-drawer-title" className="mt-1 text-xl font-bold text-slate-900">
                {job.title}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Client Budget:{' '}
                <strong className="text-slate-700">
                  {job.budgetType === 'hourly'
                    ? `$${job.budgetAmount}/hr`
                    : `$${job.budgetAmount.toLocaleString()} fixed`}
                </strong>
              </p>
            </div>
            <button
              type="button"
              onClick={closeProposalDrawer}
              aria-label="Close proposal drawer"
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
            >
              Close
            </button>
          </div>

          <form
            id="proposal-form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="mt-5 space-y-4"
          >
            <div>
              <label htmlFor="proposed-rate" className="block text-sm font-medium text-slate-700">
                Your {job.budgetType === 'hourly' ? 'Hourly Rate ($/hr)' : 'Total Bid ($)'}
              </label>
              <input
                id="proposed-rate"
                type="number"
                step="any"
                {...register('proposedRate')}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
              />
              {errors.proposedRate && (
                <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                  {errors.proposedRate.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="estimated-days" className="block text-sm font-medium text-slate-700">
                Estimated Delivery (Days)
              </label>
              <input
                id="estimated-days"
                type="number"
                {...register('estimatedDays')}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
              />
              {errors.estimatedDays && (
                <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                  {errors.estimatedDays.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="portfolio-url" className="block text-sm font-medium text-slate-700">
                Portfolio or Case Study URL (Optional)
              </label>
              <input
                id="portfolio-url"
                type="url"
                placeholder="https://github.com/your-handle"
                {...register('portfolioUrl')}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
              />
              {errors.portfolioUrl && (
                <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                  {errors.portfolioUrl.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="cover-letter" className="block text-sm font-medium text-slate-700">
                Cover Letter
              </label>
              <textarea
                id="cover-letter"
                rows={5}
                placeholder="Explain your relevant experience, architecture approach, and delivery milestones..."
                {...register('coverLetter')}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
              />
              {errors.coverLetter && (
                <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                  {errors.coverLetter.message}
                </p>
              )}
            </div>
          </form>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={closeProposalDrawer}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="proposal-form"
            disabled={isSubmitting}
            className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
          >
            Send Proposal
          </button>
        </div>
      </div>
    </div>
  );
};