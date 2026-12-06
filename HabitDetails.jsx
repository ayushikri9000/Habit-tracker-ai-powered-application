import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiCheck, FiEdit2, FiRotateCcw, FiTrash2 } from 'react-icons/fi';
import api, { completeHabit, undoHabit, errMsg } from '../api.js';
import { addDays, formatDate, todayStr } from '../utils/date.js';
import { useToast } from '../context/ToastContext.jsx';
import Loader from '../components/Loader.jsx';
import ErrorBox from '../components/ErrorBox.jsx';
import CategoryBadge from '../components/CategoryBadge.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';

export default function HabitDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await api.get(`/habits/${id}`, { params: { date: todayStr() } });
      setData(res.data);
    } catch (e) {
      setError(errMsg(e));
    }
  }, [id]);

  useEffect(() => { load(); }, [load]);

  const doneSet = useMemo(() => new Set(data?.history || []), [data]);

  // Last 35 days (5 weeks), oldest first
  const days = useMemo(() => {
    const t = todayStr();
    return Array.from({ length: 35 }, (_, i) => addDays(t, i - 34));
  }, []);

  const toggle = async () => {
    setBusy(true);
    try {
      if (data.stats.isDone) { await undoHabit(id); toast.success('Completion undone'); }
      else { await completeHabit(id); toast.success('Marked as complete'); }
      await load();
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    setBusy(true);
    try {
      await api.delete(`/habits/${id}`);
      toast.success('Habit deleted');
      navigate('/');
    } catch (e) {
      toast.error(errMsg(e));
      setBusy(false);
      setConfirm(false);
    }
  };

  if (error) return <ErrorBox message={error} />;
  if (!data) return <Loader />;

  const { habit, history, stats } = data;
  const unit = habit.frequency === 'Weekly' ? 'weeks' : 'days';

  return (
    <div className="details-page">
      <Link to="/" className="back-link"><FiArrowLeft /> Dashboard</Link>

      <div className="soft-card p-4 mt-3 mb-4">
        <div className="d-flex flex-wrap justify-content-between gap-3">
          <div>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
              <h1 className="page-title mb-0">{habit.name}</h1>
              <CategoryBadge category={habit.category} />
            </div>
            <p className="text-muted mb-1">{habit.description || 'No description.'}</p>
            <p className="small text-muted mb-0">{habit.frequency} · started {formatDate(habit.startDate)}</p>
          </div>
          <div className="d-flex gap-2 align-self-start">
            <Link to={`/habits/${id}/edit`} className="btn btn-light"><FiEdit2 /> Edit</Link>
            <button className="btn btn-outline-danger" onClick={() => setConfirm(true)}><FiTrash2 /> Delete</button>
          </div>
        </div>

        {stats.started && (
          <button className={`btn mt-3 ${stats.isDone ? 'btn-light' : 'btn-accent'}`} onClick={toggle} disabled={busy}>
            {stats.isDone ? <><FiRotateCcw /> Undo completion</> : <><FiCheck /> Mark as complete</>}
          </button>
        )}
      </div>

      <div className="stats-grid four mb-4">
        <div className="stat"><div className="stat-value">{stats.currentStreak}</div><div className="stat-label">Current streak ({unit})</div></div>
        <div className="stat"><div className="stat-value">{stats.longestStreak}</div><div className="stat-label">Longest streak ({unit})</div></div>
        <div className="stat"><div className="stat-value">{stats.totalCompletions}</div><div className="stat-label">Total completions</div></div>
        <div className="stat"><div className="stat-value">{stats.completionRate}%</div><div className="stat-label">Completion rate</div></div>
      </div>

      <h2 className="section-title">Last 5 weeks</h2>
      <div className="soft-card p-3 mb-4">
        <div className="cal-grid" role="img" aria-label="Completion calendar for the last 35 days">
          {days.map((d) => (
            <div key={d} className={`cal-cell ${doneSet.has(d) ? 'done' : ''} ${d === todayStr() ? 'today' : ''}`} title={`${formatDate(d)}${doneSet.has(d) ? ' – completed' : ''}`}>
              {new Date(`${d}T12:00:00`).getDate()}
            </div>
          ))}
        </div>
      </div>

      <h2 className="section-title">Completion history</h2>
      {history.length === 0 ? (
        <p className="text-muted">No completions yet.</p>
      ) : (
        <ul className="history-list soft-card">
          {history.map((d) => (
            <li key={d}><FiCheck className="text-success" /> {formatDate(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</li>
          ))}
        </ul>
      )}

      <ConfirmModal
        show={confirm}
        title="Delete this habit?"
        message={`"${habit.name}" and its entire completion history will be permanently removed.`}
        busy={busy}
        onConfirm={remove}
        onCancel={() => setConfirm(false)}
      />
    </div>
  );
}
