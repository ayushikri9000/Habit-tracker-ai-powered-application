import { Routes, Route, Link } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext.jsx';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import AddHabit from './pages/AddHabit.jsx';
import EditHabit from './pages/EditHabit.jsx';
import HabitDetails from './pages/HabitDetails.jsx';
import Progress from './pages/Progress.jsx';

export default function App() {
  return (
    <ToastProvider>
      <Navbar />
      <main className="container py-4 py-md-5">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/habits/new" element={<AddHabit />} />
          <Route path="/habits/:id" element={<HabitDetails />} />
          <Route path="/habits/:id/edit" element={<EditHabit />} />
          <Route path="/progress" element={<Progress />} />
          <Route
            path="*"
            element={
              <div className="text-center py-5">
                <h1 className="h3">Page not found</h1>
                <Link to="/" className="btn btn-accent mt-3">Back to dashboard</Link>
              </div>
            }
          />
        </Routes>
      </main>
    </ToastProvider>
  );
}
