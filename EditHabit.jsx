import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { errMsg } from '../api.js';
import { todayStr } from '../utils/date.js';
import { useToast } from '../context/ToastContext.jsx';
import HabitForm from '../components/HabitForm.jsx';
import Loader from '../components/Loader.jsx';
import ErrorBox from '../components/ErrorBox.jsx';

export default function EditHabit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [habit, setHabit] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get(`/habits/${id}`, { params: { date: todayStr() } })
      .then((res) => setHabit(res.data.habit))
      .catch((e) => setError(errMsg(e)));
  }, [id]);

  const submit = async (values) => {
    setBusy(true);
    try {
      await api.put(`/habits/${id}`, values);
      toast.success('Changes saved');
      navigate(`/habits/${id}`);
    } catch (e) {
      toast.error(errMsg(e));
      setBusy(false);
    }
  };

  if (error) return <ErrorBox message={error} />;
  if (!habit) return <Loader />;

  return (
    <div className="form-page">
      <h1 className="page-title">Edit habit</h1>
      <div className="soft-card p-4">
        <HabitForm initial={habit} submitLabel="Save changes" busy={busy} onSubmit={submit} onCancel={() => navigate(-1)} />
      </div>
    </div>
  );
}
