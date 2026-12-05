import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { INITIAL_JOBS } from '../data/jobs';
import {
  BudgetType,
  ExperienceLevel,
  FilterState,
  JobListing,
  NewJobInput,
  ProposalSubmission,
  UserRole,
} from '../types/marketplace';

const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  budgetTypes: [],
  minBudget: 0,
  maxBudget: 10000,
  selectedSkills: [],
  experienceLevels: [],
  onlySaved: false,
};

interface MarketplaceState {
  role: UserRole;
  jobs: JobListing[];
  savedJobIds: string[];
  proposals: ProposalSubmission[];
  filters: FilterState;
  activeProposalJobId: string | null;
  setRole: (role: UserRole) => void;
  setSearchQuery: (query: string) => void;
  toggleBudgetType: (budgetType: BudgetType) => void;
  setBudgetRange: (minBudget: number, maxBudget: number) => void;
  toggleSkill: (skill: string) => void;
  toggleExperienceLevel: (level: ExperienceLevel) => void;
  toggleOnlySaved: () => void;
  resetFilters: () => void;
  toggleSaveJob: (jobId: string) => void;
  openProposalDrawer: (jobId: string) => void;
  closeProposalDrawer: () => void;
  submitProposal: (
    jobId: string,
    payload: Omit<ProposalSubmission, 'id' | 'jobId' | 'jobTitle' | 'budgetType' | 'submittedAt'>
  ) => void;
  addJobPosting: (input: NewJobInput) => void;
}

export const useMarketplaceStore = create<MarketplaceState>()(
  persist(
    (set, get) => ({
      role: 'freelancer',
      jobs: INITIAL_JOBS,
      savedJobIds: ['job-101'],
      proposals: [],
      filters: DEFAULT_FILTERS,
      activeProposalJobId: null,

      setRole: (role) => set({ role }),

      setSearchQuery: (searchQuery) =>
        set((state) => ({
          filters: { ...state.filters, searchQuery },
        })),

      toggleBudgetType: (budgetType) =>
        set((state) => {
          const exists = state.filters.budgetTypes.includes(budgetType);
          const budgetTypes = exists
            ? state.filters.budgetTypes.filter((item) => item !== budgetType)
            : [...state.filters.budgetTypes, budgetType];
          return { filters: { ...state.filters, budgetTypes } };
        }),

      setBudgetRange: (minBudget, maxBudget) =>
        set((state) => ({
          filters: {
            ...state.filters,
            minBudget: Math.max(0, minBudget),
            maxBudget: Math.max(Math.max(0, minBudget), maxBudget),
          },
        })),

      toggleSkill: (skill) =>
        set((state) => {
          const exists = state.filters.selectedSkills.includes(skill);
          const selectedSkills = exists
            ? state.filters.selectedSkills.filter((item) => item !== skill)
            : [...state.filters.selectedSkills, skill];
          return { filters: { ...state.filters, selectedSkills } };
        }),

      toggleExperienceLevel: (level) =>
        set((state) => {
          const exists = state.filters.experienceLevels.includes(level);
          const experienceLevels = exists
            ? state.filters.experienceLevels.filter((item) => item !== level)
            : [...state.filters.experienceLevels, level];
          return { filters: { ...state.filters, experienceLevels } };
        }),

      toggleOnlySaved: () =>
        set((state) => ({
          filters: { ...state.filters, onlySaved: !state.filters.onlySaved },
        })),

      resetFilters: () => set({ filters: DEFAULT_FILTERS }),

      toggleSaveJob: (jobId) =>
        set((state) => {
          const exists = state.savedJobIds.includes(jobId);
          return {
            savedJobIds: exists
              ? state.savedJobIds.filter((id) => id !== jobId)
              : [...state.savedJobIds, jobId],
          };
        }),

      openProposalDrawer: (jobId) => set({ activeProposalJobId: jobId }),

      closeProposalDrawer: () => set({ activeProposalJobId: null }),

      submitProposal: (jobId, payload) => {
        const targetJob = get().jobs.find((job) => job.id === jobId);
        if (!targetJob) return;

        const newProposal: ProposalSubmission = {
          id: `prop-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          jobId: targetJob.id,
          jobTitle: targetJob.title,
          budgetType: targetJob.budgetType,
          proposedRate: payload.proposedRate,
          estimatedDays: payload.estimatedDays,
          coverLetter: payload.coverLetter,
          portfolioUrl: payload.portfolioUrl,
          submittedAt: new Date().toISOString(),
        };

        set((state) => ({
          proposals: [newProposal, ...state.proposals],
          jobs: state.jobs.map((job) =>
            job.id === jobId ? { ...job, proposalsCount: job.proposalsCount + 1 } : job
          ),
          activeProposalJobId: null,
        }));
      },

      addJobPosting: (input) => {
        const createdJob: JobListing = {
          id: `job-${Date.now()}`,
          title: input.title.trim(),
          clientName: input.clientName.trim(),
          clientRating: 5.0,
          postedRelative: 'Just now',
          description: input.description.trim(),
          budgetType: input.budgetType,
          budgetAmount: input.budgetAmount,
          estimatedDuration: input.estimatedDuration.trim() || '2 weeks',
          experienceLevel: input.experienceLevel,
          skills: input.skills,
          proposalsCount: 0,
          category: input.category.trim() || 'General Engineering',
        };

        set((state) => ({
          jobs: [createdJob, ...state.jobs],
        }));
      },
    }),
    {
      name: 'freegig-hub-storage-v1',
      partialize: (state) => ({
        role: state.role,
        jobs: state.jobs,
        savedJobIds: state.savedJobIds,
        proposals: state.proposals,
        filters: state.filters,
      }),
    }
  )
);

export function getFilteredJobs(jobs: JobListing[], filters: FilterState, savedJobIds: string[]): JobListing[] {
  const normalizedQuery = filters.searchQuery.trim().toLowerCase();

  return jobs.filter((job) => {
    if (filters.onlySaved && !savedJobIds.includes(job.id)) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const haystack = `${job.title} ${job.description} ${job.clientName} ${job.category} ${job.skills.join(' ')}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }

    if (filters.budgetTypes.length > 0 && !filters.budgetTypes.includes(job.budgetType)) {
      return false;
    }

    if (job.budgetAmount < filters.minBudget || job.budgetAmount > filters.maxBudget) {
      return false;
    }

    if (filters.experienceLevels.length > 0 && !filters.experienceLevels.includes(job.experienceLevel)) {
      return false;
    }

    if (filters.selectedSkills.length > 0) {
      const hasEverySelectedSkill = filters.selectedSkills.every((skill) =>
        job.skills.some((jobSkill) => jobSkill.toLowerCase() === skill.toLowerCase())
      );
      if (!hasEverySelectedSkill) {
        return false;
      }
    }

    return true;
  });
}