import React, { useState, useEffect } from 'react';
import { Calculator, CheckSquare, Users, RotateCcw, Plus } from 'lucide-react';
import { DEFAULT_CHECKLIST, ChecklistTask } from '../data/weddingData';
import {
  calculateBudgetBreakdown,
  calculateChecklistProgress,
  estimateGuestAttendance,
  formatUSD,
} from '../utils/planningLogic';
import { PageRoute } from '../components/types';
import { PageBanner } from '../components/EditorialOrnaments';

interface PlanningToolsPageProps {
  onNavigate: (route: PageRoute) => void;
}

type ActiveTool = 'budget' | 'checklist' | 'guests';

export const PlanningToolsPage: React.FC<PlanningToolsPageProps> = ({ onNavigate }) => {
  const [activeTool, setActiveTool] = useState<ActiveTool>('budget');

  // 1. Budget Calculator State
  const [totalBudget, setTotalBudget] = useState<number>(65000);
  const [guestCount, setGuestCount] = useState<number>(150);
  const [includeTent, setIncludeTent] = useState<boolean>(false);

  const budgetResult = calculateBudgetBreakdown(totalBudget, guestCount, includeTent);

  // 2. Wedding Checklist State (Persisted locally)
  const [customTasks, setCustomTasks] = useState<ChecklistTask[]>(() => {
    try {
      const saved = window.localStorage.getItem('erw_custom_tasks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem('erw_completed_tasks');
      return saved ? JSON.parse(saved) : ['t1', 't2'];
    } catch {
      return ['t1', 't2'];
    }
  });
  const [newTaskTitle, setNewTaskTitle] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem('erw_completed_tasks', JSON.stringify(completedIds));
      window.localStorage.setItem('erw_custom_tasks', JSON.stringify(customTasks));
    } catch {
      // Ignore storage failures
    }
  }, [completedIds, customTasks]);

  const allTasks = [...DEFAULT_CHECKLIST, ...customTasks];
  const checklistSummary = calculateChecklistProgress(
    allTasks.map((t) => t.id),
    completedIds,
  );

  const toggleTask = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTaskTitle.trim();
    if (!trimmed) return;
    const task: ChecklistTask = {
      id: `custom-${Date.now()}`,
      phase: 'Wedding Week',
      title: trimmed,
      note: 'Custom personal planning task',
    };
    setCustomTasks((prev) => [...prev, task]);
    setNewTaskTitle('');
  };

  // 3. Guest Count Estimator State
  const [invitedCount, setInvitedCount] = useState<number>(175);
  const [outOfTownPercent, setOutOfTownPercent] = useState<number>(35);
  const [plusOnePercent, setPlusOnePercent] = useState<number>(5);

  const guestEstimate = estimateGuestAttendance(invitedCount, outOfTownPercent, plusOnePercent);

  const phases: ChecklistTask['phase'][] = [
    '12+ Months Out',
    '9–6 Months Out',
    '5–3 Months Out',
    '1–2 Months Out',
    'Wedding Week',
  ];

  return (
    <div>
      <PageBanner
        scriptAccent="Couple Planning Suite"
        title="Budget Calculator, Checklist & Guest Estimator"
        subtitle="Interactive US planning tools calibrated for real catering percentages, milestone timelines, and table seating layouts."
      />

      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-6xl mx-auto">
          {/* Segmented Tool Switcher */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            <button
              type="button"
              onClick={() => setActiveTool('budget')}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                activeTool === 'budget'
                  ? 'bg-[#4A2040] text-[#FFFAF5] shadow-sm'
                  : 'bg-[#F8E6E3]/65 text-[#4A2040] hover:bg-[#F8E6E3]'
              }`}
            >
              <Calculator className="w-4 h-4" aria-hidden="true" />
              <span>USD Budget Calculator</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTool('checklist')}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                activeTool === 'checklist'
                  ? 'bg-[#4A2040] text-[#FFFAF5] shadow-sm'
                  : 'bg-[#F8E6E3]/65 text-[#4A2040] hover:bg-[#F8E6E3]'
              }`}
            >
              <CheckSquare className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">
                Wedding Checklist ({checklistSummary.percent}%)
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTool('guests')}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                activeTool === 'guests'
                  ? 'bg-[#4A2040] text-[#FFFAF5] shadow-sm'
                  : 'bg-[#F8E6E3]/65 text-[#4A2040] hover:bg-[#F8E6E3]'
              }`}
            >
              <Users className="w-4 h-4" aria-hidden="true" />
              <span>Guest Count Estimator</span>
            </button>
          </div>

          {/* TOOL 1: BUDGET CALCULATOR */}
          {activeTool === 'budget' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 bg-[#F8E6E3]/55 rounded-2xl p-6 sm:p-8 border border-[#4A2040]/12 space-y-6">
                <h2 className="font-serif text-3xl font-medium text-[#4A2040]">
                  Your Celebration Inputs
                </h2>

                <div>
                  <div className="flex justify-between items-baseline mb-1.5">
                    <label htmlFor="budget-total" className="text-xs font-medium text-[#4A2040]">
                      Total Wedding Budget (USD)
                    </label>
                    <span className="font-serif text-2xl font-semibold text-[#4A2040] tabular-nums">
                      {formatUSD(totalBudget)}
                    </span>
                  </div>
                  <input
                    id="budget-total"
                    type="range"
                    min={15000}
                    max={250000}
                    step={2500}
                    value={totalBudget}
                    onChange={(e) => setTotalBudget(Number(e.target.value))}
                    className="w-full accent-[#C98B8B]"
                  />
                  <div className="mt-2">
                    <label htmlFor="budget-number-input" className="sr-only">
                      Exact Total Budget USD
                    </label>
                    <input
                      id="budget-number-input"
                      type="number"
                      min={5000}
                      max={1000000}
                      step={1000}
                      value={totalBudget}
                      onChange={(e) => setTotalBudget(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#4A2040]/20 bg-white text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="budget-guests" className="block text-xs font-medium text-[#4A2040] mb-1.5">
                    Estimated Guest Count
                  </label>
                  <input
                    id="budget-guests"
                    type="number"
                    min={10}
                    max={600}
                    value={guestCount}
                    onChange={(e) => setGuestCount(Math.max(1, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#4A2040]/20 bg-white text-sm tabular-nums"
                  />
                </div>

                <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[#FFFAF5] border border-[#4A2040]/12 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeTent}
                    onChange={(e) => setIncludeTent(e.target.checked)}
                    className="w-4 h-4 accent-[#4A2040]"
                  />
                  <span className="text-sm text-[#2B2329]">
                    Include Outdoor Sailcloth Tent & Custom Lighting
                  </span>
                </label>

                <div className="pt-4 border-t border-[#4A2040]/10 flex items-center justify-between">
                  <span className="text-sm text-[#7A6E74]">Estimated Per-Guest Investment</span>
                  <span className="font-serif text-3xl font-semibold text-[#4A2040] tabular-nums">
                    {formatUSD(budgetResult.perGuestAverage)}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#FFFAF5] rounded-2xl p-6 sm:p-8 border border-[#4A2040]/12 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#4A2040]/10">
                  <h2 className="font-serif text-3xl font-medium text-[#4A2040]">
                    Recommended USD Allocation
                  </h2>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="text-sm font-medium text-[#B47373] hover:underline cursor-pointer"
                  >
                    Review With a Planner →
                  </button>
                </div>

                <div className="space-y-4">
                  {budgetResult.categories.map((cat) => (
                    <div key={cat.id} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-4">
                        <div>
                          <span className="text-sm font-medium text-[#4A2040]">{cat.label}</span>
                          <span className="text-xs text-[#7A6E74] ml-2 tabular-nums">
                            ({cat.percentage}%)
                          </span>
                        </div>
                        <span className="font-serif text-xl font-semibold text-[#4A2040] tabular-nums">
                          {formatUSD(cat.amount)}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[#F8E6E3] overflow-hidden">
                        <div
                          className="h-full bg-[#C98B8B] rounded-full transition-all duration-300"
                          style={{ width: `${cat.percentage}%` }}
                        />
                      </div>
                      <p className="text-xs text-[#7A6E74]">{cat.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TOOL 2: WEDDING CHECKLIST */}
          {activeTool === 'checklist' && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="bg-[#F8E6E3]/55 rounded-2xl p-6 border border-[#4A2040]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#4A2040]">
                    12-Month US Wedding Timeline
                  </h2>
                  <p className="text-sm text-[#7A6E74] tabular-nums">
                    {checklistSummary.completed} of {checklistSummary.total} milestones completed (
                    {checklistSummary.percent}%)
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-36 h-2.5 rounded-full bg-[#FFFAF5] overflow-hidden border border-[#4A2040]/10">
                    <div
                      className="h-full bg-[#C98B8B] transition-all duration-300"
                      style={{ width: `${checklistSummary.percent}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCompletedIds([]);
                      setCustomTasks([]);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7A6E74] hover:text-[#4A2040] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              <form onSubmit={handleAddTask} className="flex gap-2">
                <label htmlFor="new-checklist-task" className="sr-only">
                  Add a custom wedding checklist milestone
                </label>
                <input
                  id="new-checklist-task"
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="Add custom milestone (e.g. Schedule cake tasting)..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-[#4A2040]/20 bg-white text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Add Task</span>
                </button>
              </form>

              <div className="space-y-6">
                {phases.map((phase) => {
                  const phaseTasks = allTasks.filter((t) => t.phase === phase);
                  if (phaseTasks.length === 0) return null;
                  return (
                    <div
                      key={phase}
                      className="bg-[#FFFAF5] rounded-2xl border border-[#4A2040]/12 p-5 sm:p-6 space-y-3"
                    >
                      <h3 className="font-serif text-2xl font-medium text-[#4A2040] pb-2 border-b border-[#4A2040]/10">
                        {phase}
                      </h3>
                      <div className="divide-y divide-[#4A2040]/10">
                        {phaseTasks.map((task) => {
                          const done = completedIds.includes(task.id);
                          return (
                            <label
                              key={task.id}
                              className="py-3 flex items-start gap-3 cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={done}
                                onChange={() => toggleTask(task.id)}
                                className="mt-1 w-4 h-4 accent-[#4A2040]"
                              />
                              <div>
                                <p
                                  className={`text-sm font-medium transition-colors ${
                                    done ? 'line-through text-[#7A6E74]' : 'text-[#2B2329]'
                                  }`}
                                >
                                  {task.title}
                                </p>
                                <p className="text-xs text-[#7A6E74] mt-0.5">{task.note}</p>
                              </div>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TOOL 3: GUEST COUNT ESTIMATOR */}
          {activeTool === 'guests' && (
            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 bg-[#F8E6E3]/55 rounded-2xl p-6 sm:p-8 border border-[#4A2040]/12 space-y-6">
                <h2 className="font-serif text-3xl font-medium text-[#4A2040]">
                  Guest List Variables
                </h2>

                <div>
                  <label htmlFor="est-invited" className="block text-xs font-medium text-[#4A2040] mb-1.5">
                    Total Invited Guests
                  </label>
                  <input
                    id="est-invited"
                    type="number"
                    min={10}
                    max={800}
                    value={invitedCount}
                    onChange={(e) => setInvitedCount(Math.max(10, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#4A2040]/20 bg-white text-sm tabular-nums"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-[#4A2040] mb-1.5">
                    <label htmlFor="est-travel">Out-of-Town Guests (%)</label>
                    <span className="tabular-nums">{outOfTownPercent}%</span>
                  </div>
                  <input
                    id="est-travel"
                    type="range"
                    min={0}
                    max={100}
                    value={outOfTownPercent}
                    onChange={(e) => setOutOfTownPercent(Number(e.target.value))}
                    className="w-full accent-[#C98B8B]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-[#4A2040] mb-1.5">
                    <label htmlFor="est-plusone">Plus-One Buffer (%)</label>
                    <span className="tabular-nums">{plusOnePercent}%</span>
                  </div>
                  <input
                    id="est-plusone"
                    type="range"
                    min={0}
                    max={25}
                    value={plusOnePercent}
                    onChange={(e) => setPlusOnePercent(Number(e.target.value))}
                    className="w-full accent-[#C98B8B]"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 bg-[#FFFAF5] rounded-2xl p-6 sm:p-8 border border-[#4A2040]/12 shadow-sm space-y-6">
                <h2 className="font-serif text-3xl font-medium text-[#4A2040]">
                  Projected Attendance & Seating
                </h2>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#F8E6E3]/50 p-4 border border-[#4A2040]/10">
                    <p className="text-xs text-[#7A6E74]">Expected Attending</p>
                    <p className="font-serif text-4xl font-semibold text-[#4A2040] tabular-nums mt-1">
                      {guestEstimate.expectedAttending}
                    </p>
                    <p className="text-xs text-[#7A6E74] tabular-nums mt-0.5">
                      ~{guestEstimate.attendanceRatePercent}% RSVP rate
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#C9D5C0]/35 p-4 border border-[#C9D5C0]">
                    <p className="text-xs text-[#7A6E74]">Catering Headcount</p>
                    <p className="font-serif text-4xl font-semibold text-[#4A2040] tabular-nums mt-1">
                      {guestEstimate.recommendedCateringCount}
                    </p>
                    <p className="text-xs text-[#7A6E74] mt-0.5">Includes 3% vendor/buffer</p>
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#4A2040]/10 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#7A6E74]">Rectangular Banquet Tables (8 guests/table)</span>
                    <span className="font-semibold text-[#4A2040] tabular-nums">
                      {guestEstimate.banquetTablesOf8} tables
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7A6E74]">Classic 60” Round Tables (10 guests/table)</span>
                    <span className="font-semibold text-[#4A2040] tabular-nums">
                      {guestEstimate.roundTablesOf10} tables
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('/venues')}
                  className="w-full py-3 rounded-xl bg-[#4A2040] hover:bg-[#3A1732] text-[#FFFAF5] text-sm font-medium transition-colors cursor-pointer"
                >
                  Match Venues to {guestEstimate.expectedAttending} Guests
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
