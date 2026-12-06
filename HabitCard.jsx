import { Link } from 'react-router-dom';
import { FiCheck, FiEdit2, FiTrash2, FiRotateCcw } from 'react-icons/fi';
import { MdLocalFireDepartment } from 'react-icons/md';
import CategoryBadge from './CategoryBadge.jsx';
import { formatDate } from '../utils/date.js';

export default function HabitCard({ habit, busy, onToggle, onDelete }) {
  const { _id, name, description, category, frequency, isDone, started, currentStreak, startDate } = habit;
  const unit = frequency === 'Weekly' ? 'wk' : 'day';
  const doneLabel = frequency === 'Weekly' ? 'Done this week' : 'Done today';

  return (
    <article className={`habit-card soft-card ${isDone ? 'is-done' : ''}`}>
      <div className="d-flex gap-3 align-items-start">
        <button
          className={`check-btn ${isDone ? 'checked' : ''}`}
          onClick={() => onToggle(habit)}
          disabled={busy || !started}
          aria-label={isDone ? `Undo completion of ${name}` : `Mark ${name} as complete`}
          title={isDone ? 'Undo completion' : 'Mark as complete'}
        >
          {busy ? <span className="spinner-border spinner-border-sm" /> : <FiCheck size={20} />}
        </button>

        <div className="flex-grow-1 min-w-0">
          <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
            <Link to={`/habits/${_id}`} className="habit-title">{name}</Link>
            <CategoryBadge category={category} />
          </div>
          {description && <p className="habit-desc">{description}</p>}
          <div className="habit-meta">
            <span>{frequency}</span>
            <span className={currentStreak ? 'streak on' : 'streak'}>
              <MdLocalFireDepartment /> {currentStreak} {unit} streak
            </span>
            {!started && <span>Starts {formatDate(startDate)}</span>}
            {started && isDone && <span className="text-success fw-semibold">{doneLabel}</span>}
          </div>
        </div>

        <div className="card-actions">
          <Link to={`/habits/${_id}/edit`} className="icon-btn" aria-label={`Edit ${name}`} title="Edit"><FiEdit2 /></Link>
          <button className="icon-btn danger" onClick={() => onDelete(habit)} aria-label={`Delete ${name}`} title="Delete"><FiTrash2 /></button>
        </div>
      </div>

      {started && (
        <div className="mt-3">
          <button
            className={`btn btn-sm ${isDone ? 'btn-light' : 'btn-accent'}`}
            onClick={() => onToggle(habit)}
            disabled={busy}
          >
            {isDone ? <><FiRotateCcw /> Undo</> : <><FiCheck /> Mark as complete</>}
          </button>
        </div>
      )}
    </article>
  );
}
