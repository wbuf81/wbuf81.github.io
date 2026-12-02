import React from 'react';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import WeekLead from '@/app/health/components/WeekLead';
import { PhaseSummary, WeeklyTrendRow } from '@/types/health';

function row(overrides: Partial<WeeklyTrendRow> & { weekStart: string }): WeeklyTrendRow {
  return {
    weekEnd: '2026-08-23',
    label: 'Aug 17',
    dayCount: 7,
    isPartial: false,
    avgWeight: 203.5,
    weightChange: -0.4,
    avgCals: 2393,
    calsVsGoal: -57,
    avgProtein: 201,
    calsDayCount: 7,
    proteinDayCount: 7,
    avgCarbs: 270,
    avgFat: 63,
    avgSteps: 14855,
    workouts: 5,
    cardioSessions: 4,
    cardioMinutes: 135,
    phase: null,
    ...overrides,
  };
}

const PHASE: PhaseSummary = {
  type: 'cut',
  label: 'Cut',
  note: '',
  start: '2026-07-20',
  end: null,
  isOngoing: true,
  startLabel: 'Jul 20',
  endLabel: null,
  dayCount: 35,
  weekCount: 5,
  startWeight: 210.2,
  currentWeight: 204.6,
  weightChange: -5.6,
  weightChangePerWeek: -1.1,
  recentChangePerWeek: -0.5,
  goalWeight: 190,
  ratePerWeek: null,
  goalRemaining: 14.6,
  goalPercent: 28,
  projectedGoalDate: '2026-11-22',
  projectedGoalLabel: 'Nov 22',
  avgCals: 2400,
  avgProtein: 205,
  avgSteps: 15578,
  workouts: 25,
  cardioSessions: 18,
  cardioMinutes: 555,
};

const WEEKS = [
  row({ weekStart: '2026-08-10', label: 'Aug 10', avgWeight: 203.9, weightChange: -0.7 }),
  row({ weekStart: '2026-08-17' }),
];

describe('WeekLead', () => {
  it('leads with the newest week average, not the last reading', () => {
    render(<WeekLead rows={WEEKS} phase={PHASE} weightUnit="lb" />);

    expect(screen.getByText('203.5 lb')).toBeInTheDocument();
    expect(screen.getByText(/−0\.4 lb vs the week before|-0\.4 lb vs the week before/)).toBeInTheDocument();
  });

  it('reads a falling average as the good direction', () => {
    render(<WeekLead rows={WEEKS} phase={PHASE} weightUnit="lb" />);

    expect(screen.getByText(/vs the week before/).className).toContain('is-good');
  });

  it('reads a rising average as the wrong direction on a cut', () => {
    render(<WeekLead rows={[row({ weekStart: '2026-08-17', weightChange: 0.6 })]} phase={PHASE} weightUnit="lb" />);

    expect(screen.getByText(/vs the week before/).className).toContain('is-over');
  });

  it('says so when there is no earlier week to compare against', () => {
    render(<WeekLead rows={[row({ weekStart: '2026-08-17', weightChange: null })]} phase={PHASE} weightUnit="lb" />);

    expect(screen.getByText('no earlier week to compare')).toBeInTheDocument();
  });

  it('marks a week that is still filling up', () => {
    render(
      <WeekLead
        rows={[row({ weekStart: '2026-08-17', isPartial: true, dayCount: 3 })]}
        phase={PHASE}
        weightUnit="lb"
      />
    );

    expect(screen.getByText('This week so far')).toBeInTheDocument();
    expect(screen.getByText(/3 days recorded/)).toBeInTheDocument();
  });

  it('renders nothing with no weeks at all', () => {
    const { container } = render(<WeekLead rows={[]} phase={PHASE} weightUnit="lb" />);

    expect(container).toBeEmptyDOMElement();
  });

  it('tells the block story below the weekly headline', () => {
    render(<WeekLead rows={WEEKS} phase={PHASE} weightUnit="lb" />);

    expect(screen.getByText(/the cut so far/i)).toBeInTheDocument();
    expect(screen.getByText('210.2 lb')).toBeInTheDocument();
    expect(screen.getByText('14.6 lb to go')).toBeInTheDocument();
    expect(screen.getByText('Nov 22')).toBeInTheDocument();
    expect(screen.getByText('at the recent pace')).toBeInTheDocument();
    expect(screen.getByText('−0.5 lb')).toBeInTheDocument();
    expect(screen.getByText('last 3 weeks')).toBeInTheDocument();
  });

  it('draws the block as a track from the start to the goal, a notch per week', () => {
    render(<WeekLead rows={WEEKS} phase={PHASE} weightUnit="lb" />);

    const track = screen.getByRole('img', { name: /28 percent of the way/ });
    expect(track.querySelectorAll('.h-notch')).toHaveLength(2);
    expect(track.querySelector('.h-fill')).toHaveStyle({ width: '28%' });
  });

  it('has no track and nothing to go without a goal', () => {
    render(
      <WeekLead
        rows={WEEKS}
        phase={{ ...PHASE, goalWeight: null, goalRemaining: null, goalPercent: null, projectedGoalDate: null, projectedGoalLabel: null }}
        weightUnit="lb"
      />
    );

    expect(screen.queryByRole('img', { name: /percent of the way/ })).not.toBeInTheDocument();
    expect(screen.queryByText(/to go/)).not.toBeInTheDocument();
  });

  it('stands on its own with no phase running', () => {
    render(<WeekLead rows={WEEKS} phase={null} weightUnit="lb" />);

    expect(screen.getByText('203.5 lb')).toBeInTheDocument();
    expect(screen.queryByText(/so far/i)).not.toBeInTheDocument();
  });
  it('says how many days of food the calorie and protein averages cover when some went unlogged', () => {
    const weeks = [WEEKS[0], row({ weekStart: '2026-08-17', calsDayCount: 5, proteinDayCount: 5 })];
    render(<WeekLead rows={weeks} phase={PHASE} weightUnit="lb" />);

    const cals = screen.getByText('Avg calories').parentElement as HTMLElement;
    const protein = screen.getByText('Avg protein').parentElement as HTMLElement;
    expect(cals).toHaveTextContent('−57 vs target · 5 of 7 days');
    expect(protein).toHaveTextContent('per day · 5 of 7 days');
    // The count is a plain fact: the calorie line's tone stays on its own words.
    const count = cals.querySelector('.h-logged') as HTMLElement;
    expect(count.className).not.toMatch(/is-good|is-over/);
    expect(screen.getByText('−57 vs target')).toHaveClass('is-good');
  });

  it('says nothing about logged days when every recorded day is logged, or none is', () => {
    const { unmount } = render(<WeekLead rows={WEEKS} phase={PHASE} weightUnit="lb" />);
    expect(screen.queryByText(/ of 7 days/)).toBeNull();
    unmount();

    const none = [WEEKS[0], row({ weekStart: '2026-08-17', avgCals: null, calsVsGoal: null, avgProtein: null, calsDayCount: 0, proteinDayCount: 0 })];
    render(<WeekLead rows={none} phase={PHASE} weightUnit="lb" />);
    expect(screen.queryByText(/of 7 days/)).toBeNull();
  });
});
