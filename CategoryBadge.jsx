import { CATEGORY_COLORS } from '../utils/constants.js';

export default function CategoryBadge({ category }) {
  const [bg, fg] = CATEGORY_COLORS[category] || CATEGORY_COLORS.Other;
  return <span className="cat-badge" style={{ background: bg, color: fg }}>{category}</span>;
}
