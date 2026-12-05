export type UserRole = 'freelancer' | 'client';

export type BudgetType = 'hourly' | 'fixed';

export type ExperienceLevel = 'entry' | 'intermediate' | 'senior';

export interface JobListing {
  id: string;
  title: string;
  clientName: string;
  clientRating: number;
  postedRelative: string;
  description: string;
  budgetType: BudgetType;
  budgetAmount: number;
  estimatedDuration: string;
  experienceLevel: ExperienceLevel;
  skills: string[];
  proposalsCount: number;
  category: string;
}

export interface ProposalSubmission {
  id: string;
  jobId: string;
  jobTitle: string;
  proposedRate: number;
  budgetType: BudgetType;
  estimatedDays: number;
  coverLetter: string;
  portfolioUrl: string;
  submittedAt: string;
}

export interface FilterState {
  searchQuery: string;
  budgetTypes: BudgetType[];
  minBudget: number;
  maxBudget: number;
  selectedSkills: string[];
  experienceLevels: ExperienceLevel[];
  onlySaved: boolean;
}

export interface NewJobInput {
  title: string;
  clientName: string;
  description: string;
  budgetType: BudgetType;
  budgetAmount: number;
  estimatedDuration: string;
  experienceLevel: ExperienceLevel;
  skills: string[];
  category: string;
}