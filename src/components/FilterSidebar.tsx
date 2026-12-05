import React, { useState } from 'react';
import { AVAILABLE_SKILLS } from '../data/jobs';
import { useMarketplaceStore } from '../store/useMarketplaceStore';
import { BudgetType, ExperienceLevel } from '../types/marketplace';

const EXPERIENCE_OPTIONS: { value: ExperienceLevel; label: string }[] = [
  { value: 'entry', label: 'Entry Level' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'senior', label: 'Senior / Expert' },
];

const BUDGET_TYPE_OPTIONS: { value: BudgetType; label: string }[] = [
  { value: 'hourly', label: 'Hourly Rate ($/hr)' },
  { value: 'fixed', label: 'Fixed Price ($)' },
];

export const FilterSidebar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const filters = useMarketplaceStore((s) => s.filters);
  const toggleBudgetType = useMarketplaceStore((s) => s.toggleBudgetType);
  const setBudgetRange = useMarketplaceStore((s) => s.setBudgetRange);
  const toggleSkill = useMarketplaceStore((s) => s.toggleSkill);
  const toggleExperienceLevel = useMarketplaceStore((s) => s.toggleExperienceLevel);
  const toggleOnlySaved = useMarketplaceStore((s) => s.toggleOnlySaved);
  const resetFilters = useMarketplaceStore((s) => s.resetFilters);

  const filterBody = (
    <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">Filters</h2>
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs font-semibold text-sky-600 hover:text-sky-700"
        >
          Reset all
        </button>
      </div>

      <div>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={filters.onlySaved}
            onChange={toggleOnlySaved}
            className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
          />
          <span>Saved jobs only</span>
        </label>
      </div>

      <fieldset className="space-y-2.5">
        <legend className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Contract Type
        </legend>
        {BUDGET_TYPE_OPTIONS.map((option) => {
          const checked = filters.budgetTypes.includes(option.value);
          return (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleBudgetType(option.value)}
                className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              />
              <span>{option.label}</span>
            </label>
          );
        })}
      </fieldset>

      <div className="space-y-3">
        <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
          Budget / Rate Range ($)
        </span>
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="min-budget-input" className="block text-xs text-slate-500">
              Min ($)
            </label>
            <input
              id="min-budget-input"
              type="number"
              min={0}
              value={filters.minBudget}
              onChange={(e) => setBudgetRange(Number(e.target.value) || 0, filters.maxBudget)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="max-budget-input" className="block text-xs text-slate-500">
              Max ($)
            </label>
            <input
              id="max-budget-input"
              type="number"
              min={0}
              value={filters.maxBudget}
              onChange={(e) => setBudgetRange(filters.minBudget, Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <fieldset className="space-y-2.5">
        <legend className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Experience Level
        </legend>
        {EXPERIENCE_OPTIONS.map((option) => {
          const checked = filters.experienceLevels.includes(option.value);
          return (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleExperienceLevel(option.value)}
                className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              />
              <span>{option.label}</span>
            </label>
          );
        })}
      </fieldset>

      <div className="space-y-2.5">
        <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
          Skill Tags (All Selected)
        </span>
        <div className="flex flex-wrap gap-1.5">
          {AVAILABLE_SKILLS.map((skill) => {
            const active = filters.selectedSkills.includes(skill);
            return (
              <button
                key={skill}
                type="button"
                onClick={() => toggleSkill(skill)}
                aria-pressed={active}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {skill}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <aside aria-label="Job filters" className="w-full lg:w-72 lg:shrink-0">
      <div className="mb-3 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center justify-between rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800"
        >
          <span>{mobileOpen ? 'Hide Filter Options' : 'Show Filter Options'}</span>
          <span className="text-xs text-sky-600">
            {filters.selectedSkills.length + filters.budgetTypes.length + filters.experienceLevels.length} active
          </span>
        </button>
      </div>

      <div className={`${mobileOpen ? 'block' : 'hidden'} lg:block`}>{filterBody}</div>
    </aside>
  );
};