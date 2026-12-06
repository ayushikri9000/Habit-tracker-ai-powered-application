import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus } from 'react-icons/fi';
import api, { completeHabit, undoHabit, errMsg } from '../api.js';
import { todayStr, formatDate } from '../utils/date.js';
import { motivation } from '../utils/constants.js';
import { useToast } from '../context/ToastContext.jsx';
import Loader from '../components/Loader.jsx';
import ErrorBox from '../components/ErrorBox.jsx';
import EmptyState from '../components/EmptyState.jsx';
import HabitCard from '../components/HabitCard.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';
import ProgressRing from '../components/ProgressRing.jsx';

function Stat({ value, label }) {
  return (
    <div className="stat">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Dashboard() {
  const toast = useToast();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await api.get('/stats/dashboard', { params: { date: todayStr() } });
      setData(res.data);
      setError('');
    } catch (e) {
      setError(errMsg(e));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const toggle = async (habit) => {
    setBusyId(habit._id);
    try {
      if (habit.isDone) {
        await undoHabit(habit._id);
        toast.success(`Undid "${habit.name}"`);
      } else {
        await completeHabit(habit._id);
        toast.success(`Completed "${habit.name}"`);
      }
      await load();
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setBusyId(null);
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/habits/${toDelete._id}`);
      toast.success(`Deleted "${toDelete.name}"`);
      setToDelete(null);
      await load();
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <Loader label="Loading your habits…" />;
  if (error && !data) return <ErrorBox message={error} onRetry={load} />;

  const d = data;
  return (
    <>
      <section className="hero soft-card mb-4">
        <div className="hero-copy">
          <p className="hero-date">{formatDate(d.today, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          <h1>{d.dueToday === 0 ? 'Ready when you are' : `${d.completedToday} of ${d.dueToday} done today`}</h1>
          <p className="hero-msg">{motivation(d)}</p>
          <Link to="/habits/new" className="btn btn-accent mt-2"><FiPlus /> Add habit</Link>
        </div>
        <ProgressRing percent={d.todayPercentage} label="today" />
      </section>

      <section className="stats-grid mb-5" aria-label="Summary">
        <Stat value={d.totalHabits} label="Total habits" />
        <Stat value={d.completedToday} label="Completed today" />
        <Stat value={d.pendingToday} label="Pending today" />
        <Stat value={`${d.overallPercentage}%`} label="Overall completion" />
        <Stat value={d.currentStreak} label="Current streak" />
      </section>

      <h2 className="section-title">Your habits</h2>
      {d.habits.length === 0 ? (
        <EmptyState
          title="No habits yet"
          text="Add your first habit and start tracking it today."
          actionTo="/habits/new"
          actionLabel="Add your first habit"
        />
      ) : (
        <div className="habit-list">
          {d.habits.map((h) => (
            <HabitCard key={h._id} habit={h} busy={busyId === h._id} onToggle={toggle} onDelete={setToDelete} />
          ))}
        </div>
      )}

      <ConfirmModal
        show={!!toDelete}
        title="Delete this habit?"
        message={toDelete ? `"${toDelete.name}" and its entire completion history will be permanently removed.` : ''}
        busy={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  );
}
