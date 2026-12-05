import React, { useState } from 'react';
import { AVAILABLE_SKILLS } from '../data/jobs';
import { useMarketplaceStore } from '../store/useMarketplaceStore';
import { BudgetType, ExperienceLevel } from '../types/marketplace';

export const AnalyticsDashboard: React.FC = () => {
  const role = useMarketplaceStore((s) => s.role);
  const jobs = useMarketplaceStore((s) => s.jobs);
  const proposals = useMarketplaceStore((s) => s.proposals);
  const savedJobIds = useMarketplaceStore((s) => s.savedJobIds);
  const addJobPosting = useMarketplaceStore((s) => s.addJobPosting);

  const [title, setTitle] = useState('');
  const [clientName, setClientName] = useState('');
  const [category, setCategory] = useState('Full-Stack Web');
  const [budgetType, setBudgetType] = useState<BudgetType>('fixed');
  const [budgetAmount, setBudgetAmount] = useState<number>(1800);
  const [estimatedDuration, setEstimatedDuration] = useState('2 weeks');
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>('intermediate');
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['React', 'TypeScript']);
  const [description, setDescription] = useState('');
  const [formMessage, setFormMessage] = useState<string | null>(null);

  const totalOpenGigs = jobs.length;
  const hourlyJobs = jobs.filter((j) => j.budgetType === 'hourly');
  const fixedJobs = jobs.filter((j) => j.budgetType === 'fixed');
  const avgHourlyRate =
    hourlyJobs.length > 0
      ? Math.round(hourlyJobs.reduce((acc, j) => acc + j.budgetAmount, 0) / hourlyJobs.length)
      : 0;
  const avgFixedBudget =
    fixedJobs.length > 0
      ? Math.round(fixedJobs.reduce((acc, j) => acc + j.budgetAmount, 0) / fixedJobs.length)
      : 0;

  const skillCounts = AVAILABLE_SKILLS.map((skill) => ({
    skill,
    count: jobs.filter((j) => j.skills.includes(skill)).length,
  })).sort((a, b) => b.count - a.count);

  const maxSkillCount = Math.max(1, ...skillCounts.map((s) => s.count));

  const toggleNewJobSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((item) => item !== skill) : [...prev, skill]
    );
  };

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !clientName.trim() || description.trim().length < 15) {
      setFormMessage('Please fill in title, client name, and a description (15+ chars).');
      return;
    }

    addJobPosting({
      title,
      clientName,
      category,
      budgetType,
      budgetAmount: Math.max(1, budgetAmount),
      estimatedDuration,
      experienceLevel,
      skills: selectedSkills.length > 0 ? selectedSkills : ['TypeScript'],
      description,
    });

    setTitle('');
    setClientName('');
    setDescription('');
    setFormMessage('New job listing published to the live marketplace feed.');
  };

  return (
    <section aria-label="Marketplace analytics" className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Active Listings
          </p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{totalOpenGigs}</p>
          <p className="mt-1 text-xs text-slate-500">
            {hourlyJobs.length} hourly • {fixedJobs.length} fixed
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Avg. Hourly Rate
          </p>
          <p className="mt-1 text-2xl font-bold text-slate-900">${avgHourlyRate}/hr</p>
          <p className="mt-1 text-xs text-slate-500">Across {hourlyJobs.length} hourly gigs</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Avg. Fixed Budget
          </p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            ${avgFixedBudget.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-500">Across {fixedJobs.length} fixed projects</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Your Activity
          </p>
          <p className="mt-1 text-2xl font-bold text-sky-700">{proposals.length} Sent</p>
          <p className="mt-1 text-xs text-slate-500">{savedJobIds.length} bookmarked jobs</p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">
          Skill Demand Breakdown
        </h2>
        <div className="mt-4 space-y-2.5">
          {skillCounts.slice(0, 6).map(({ skill, count }) => {
            const widthPercent = Math.round((count / maxSkillCount) * 100);
            return (
              <div key={skill} className="space-y-1">
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <span>{skill}</span>
                  <span>{count} gigs</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-sky-600 transition-all"
                    style={{ width: `${widthPercent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {role === 'client' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-base font-bold text-slate-900">Post a New Freelance Gig</h2>
          <p className="mt-1 text-xs text-slate-500">
            Client Mode publisher adds live jobs directly into the marketplace store.
          </p>

          <form onSubmit={handleCreateJob} className="mt-4 space-y-3">
            <div>
              <label htmlFor="new-job-title" className="block text-xs font-semibold text-slate-700">
                Gig Title
              </label>
              <input
                id="new-job-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Build GraphQL API Gateway"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="new-job-client" className="block text-xs font-semibold text-slate-700">
                  Client / Company Name
                </label>
                <input
                  id="new-job-client"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g., Acme Labs"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>

              <div>
                <label htmlFor="new-job-category" className="block text-xs font-semibold text-slate-700">
                  Category
                </label>
                <input
                  id="new-job-category"
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label htmlFor="new-job-type" className="block text-xs font-semibold text-slate-700">
                  Budget Type
                </label>
                <select
                  id="new-job-type"
                  value={budgetType}
                  onChange={(e) => setBudgetType(e.target.value as BudgetType)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
                >
                  <option value="fixed">Fixed Price ($)</option>
                  <option value="hourly">Hourly ($/hr)</option>
                </select>
              </div>

              <div>
                <label htmlFor="new-job-amount" className="block text-xs font-semibold text-slate-700">
                  Budget ($)
                </label>
                <input
                  id="new-job-amount"
                  type="number"
                  min={1}
                  value={budgetAmount}
                  onChange={(e) => setBudgetAmount(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
                />
              </div>

              <div>
                <label htmlFor="new-job-level" className="block text-xs font-semibold text-slate-700">
                  Experience
                </label>
                <select
                  id="new-job-level"
                  value={experienceLevel}
                  onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
                >
                  <option value="entry">Entry</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="senior">Senior</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="new-job-duration" className="block text-xs font-semibold text-slate-700">
                Estimated Timeline
              </label>
              <input
                id="new-job-duration"
                type="text"
                value={estimatedDuration}
                onChange={(e) => setEstimatedDuration(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700">Required Skills</span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {AVAILABLE_SKILLS.map((skill) => {
                  const active = selectedSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleNewJobSkill(skill)}
                      className={`rounded-md px-2 py-1 text-xs font-medium ${
                        active ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="new-job-desc" className="block text-xs font-semibold text-slate-700">
                Project Scope & Deliverables
              </label>
              <textarea
                id="new-job-desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe technical requirements, deliverables, and acceptance criteria..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
              />
            </div>

            {formMessage && (
              <p role="status" className="text-xs font-semibold text-emerald-700">
                {formMessage}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Publish Gig
            </button>
          </form>
        </div>
      )}

      {proposals.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">
            Submitted Proposals ({proposals.length})
          </h2>
          <ul className="mt-3 space-y-2.5">
            {proposals.map((prop) => (
              <li
                key={prop.id}
                className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs"
              >
                <div className="flex items-center justify-between font-semibold text-slate-900">
                  <span>{prop.jobTitle}</span>
                  <span>
                    {prop.budgetType === 'hourly'
                      ? `$${prop.proposedRate}/hr`
                      : `$${prop.proposedRate.toLocaleString()}`}
                  </span>
                </div>
                <p className="mt-1 text-slate-500">Turnaround: {prop.estimatedDays} days</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};