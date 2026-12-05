import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from './App';
import { INITIAL_JOBS } from './data/jobs';
import { useMarketplaceStore } from './store/useMarketplaceStore';

describe('FreeGig Hub Marketplace', () => {
  beforeEach(() => {
    window.localStorage.clear();
    useMarketplaceStore.setState({
      role: 'freelancer',
      jobs: INITIAL_JOBS,
      savedJobIds: ['job-101'],
      proposals: [],
      filters: {
        searchQuery: '',
        budgetTypes: [],
        minBudget: 0,
        maxBudget: 10000,
        selectedSkills: [],
        experienceLevels: [],
        onlySaved: false,
      },
      activeProposalJobId: null,
    });
  });

  it('renders open gigs and filters by search query and skill tag', () => {
    render(<App />);
    expect(screen.getByText(/Open Freelance Gigs \(6\)/i)).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/Search jobs by title, skill, or client/i);
    fireEvent.change(searchInput, { target: { value: 'FastAPI' } });
    expect(screen.getByText(/Open Freelance Gigs \(1\)/i)).toBeInTheDocument();
    expect(screen.getByText(/FastAPI & PostgreSQL Billing Microservice/i)).toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: '' } });
    expect(screen.getByText(/Open Freelance Gigs \(6\)/i)).toBeInTheDocument();
  });

  it('toggles saved job state in Zustand store', () => {
    render(<App />);
    const saveSecondJobBtn = screen.getByRole('button', {
      name: /Save FastAPI & PostgreSQL Billing Microservice/i,
    });
    fireEvent.click(saveSecondJobBtn);
    expect(
      screen.getByRole('button', {
        name: /Unsave FastAPI & PostgreSQL Billing Microservice/i,
      })
    ).toBeInTheDocument();
    expect(useMarketplaceStore.getState().savedJobIds).toContain('job-102');
  });

  it('validates and submits a proposal through React Hook Form + Zod', async () => {
    render(<App />);
    const submitButtons = screen.getAllByRole('button', { name: /Submit Proposal/i });
    fireEvent.click(submitButtons[0]);

    const dialog = screen.getByRole('dialog', {
      name: /Senior React & TypeScript Dashboard Engineer/i,
    });
    const sendBtn = within(dialog).getByRole('button', { name: /Send Proposal/i });
    fireEvent.click(sendBtn);

    await waitFor(() => {
      expect(
        within(dialog).getByText(/Cover letter must be at least 25 characters/i)
      ).toBeInTheDocument();
    });

    const coverLetterInput = within(dialog).getByLabelText(/Cover Letter/i);
    fireEvent.change(coverLetterInput, {
      target: {
        value:
          'I have shipped production React and TypeScript analytics dashboards with strict type safety.',
      },
    });
    fireEvent.click(sendBtn);

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(useMarketplaceStore.getState().proposals).toHaveLength(1);
  });

  it('switches to Client Mode and publishes a new job listing', () => {
    render(<App />);
    const clientModeBtn = screen.getByRole('button', { name: /Client Mode/i });
    fireEvent.click(clientModeBtn);

    expect(screen.getByRole('heading', { name: /Post a New Freelance Gig/i })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Gig Title/i), {
      target: { value: 'Build Distributed Queue Monitor' },
    });
    fireEvent.change(screen.getByLabelText(/Client \/ Company Name/i), {
      target: { value: 'QueueWorks' },
    });
    fireEvent.change(screen.getByLabelText(/Project Scope & Deliverables/i), {
      target: { value: 'Implement real-time worker health checks and alert webhooks.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Publish Gig/i }));

    expect(screen.getByText(/Build Distributed Queue Monitor/i)).toBeInTheDocument();
    expect(screen.getByText(/Open Freelance Gigs \(7\)/i)).toBeInTheDocument();
  });
});