import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FiMenu, FiX, FiPlus } from 'react-icons/fi';
import { GiSprout } from 'react-icons/gi';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const link = ({ isActive }) => `nav-link app-nav-link${isActive ? ' active' : ''}`;

  return (
    <header className="app-navbar">
      <div className="container d-flex align-items-center justify-content-between py-2">
        <Link to="/" className="brand" onClick={close}>
          <GiSprout size={24} /> <span>Habit Tracker</span>
        </Link>

        <button
          className="btn btn-link d-md-none nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/" end className={link} onClick={close}>Dashboard</NavLink>
          <NavLink to="/progress" className={link} onClick={close}>Progress</NavLink>
          <NavLink to="/habits/new" className="btn btn-accent btn-sm ms-md-2" onClick={close}>
            <FiPlus /> Add habit
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
