import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { errMsg } from '../api.js';
import { todayStr, weekdayShort } from '../utils/date.js';
import Loader from '../components/Loader.jsx';
import ErrorBox from '../components/ErrorBox.jsx';
import EmptyState from '../components/EmptyState.jsx';
import CategoryBadge from '../components/CategoryBadge.jsx';
import ProgressRing from '../components/ProgressRing.jsx';

export default function Progress() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await api.get('/stats/progress', { params: { date: todayStr() } });
      setData(res.data);
      setError('');
    } catch (e) {
      setError(errMsg(e));
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  if (error) return <ErrorBox message={error} onRetry={load} />;
  if (!data) return <Loader />;
  if (data.totalHabits === 0) {
    return (
      <EmptyState title="Nothing to measure yet" text="Add a habit and complete it to see your progress here." actionTo="/habits/new" actionLabel="Add a habit" />
    );
  }

  const { daily, weekly, last7Days, habitStreaks, totalCompletions } = data;

  return (
    <>
      <h1 className="page-title">Progress</h1>

      <div className="row g-3 mb-4">
        <div className="col-md-5">
          <div className="soft-card p-4 h-100 d-flex align-items-center gap-4">
            <ProgressRing percent={daily.percentage} size={120} stroke={10} />
            <div>
              <h2 className="h6 mb-1">Today</h2>
              <p className="text-muted mb-0">{daily.completed} of {daily.due} habits completed</p>
            </div>
          </div>
        </div>
        <div className="col-md-7">
          <div className="stats-grid three h-100">
            <div className="stat"><div className="stat-value">{weekly.percentage}%</div><div className="stat-label">Daily habits, last 7 days</div></div>
            <div className="stat"><div className="stat-value">{weekly.weeklyHabitsDone}/{weekly.weeklyHabitsDue}</div><div className="stat-label">Weekly habits this week</div></div>
            <div className="stat"><div className="stat-value">{totalCompletions}</div><div className="stat-label">Total completed</div></div>
          </div>
        </div>
      </div>

      <h2 className="section-title">Last 7 days</h2>
      <div className="soft-card p-4 mb-4">
        <div className="bars">
          {last7Days.map((d) => (
            <div key={d.date} className="bar-col">
              <div className="bar-value">{d.due ? `${d.completed}/${d.due}` : '–'}</div>
              <div className="bar-track" title={`${d.percentage}%`}>
                <div className="bar-fill" style={{ height: `${d.percentage}%` }} />
              </div>
              <div className="bar-label">{weekdayShort(d.date)}</div>
            </div>
          ))}
        </div>
      </div>

      <h2 className="section-title">Streaks by habit</h2>
      <div className="soft-card table-wrap">
        <table className="table align-middle mb-0">
          <thead>
            <tr><th>Habit</th><th className="text-end">Current</th><th className="text-end">Longest</th><th className="text-end">Done</th><th className="text-end">Rate</th></tr>
          </thead>
          <tbody>
            {habitStreaks.map((h) => (
              <tr key={h._id}>
                <td>
                  <Link to={`/habits/${h._id}`} className="habit-title">{h.name}</Link>{' '}
                  <CategoryBadge category={h.category} />
                </td>
                <td className="text-end">{h.currentStreak} {h.frequency === 'Weekly' ? 'wk' : 'd'}</td>
                <td className="text-end">{h.longestStreak} {h.frequency === 'Weekly' ? 'wk' : 'd'}</td>
                <td className="text-end">{h.totalCompletions}</td>
                <td className="text-end">{h.completionRate}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
