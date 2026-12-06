import { Link } from 'react-router-dom';
import { GiSprout } from 'react-icons/gi';

export default function EmptyState({ title, text, actionTo, actionLabel }) {
  return (
    <div className="empty-state">
      <GiSprout size={44} />
      <h3>{title}</h3>
      <p>{text}</p>
      {actionTo && <Link to={actionTo} className="btn btn-accent">{actionLabel}</Link>}
    </div>
  );
}
