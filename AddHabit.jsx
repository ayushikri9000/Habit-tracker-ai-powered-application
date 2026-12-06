import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { errMsg } from '../api.js';
import { useToast } from '../context/ToastContext.jsx';
import HabitForm from '../components/HabitForm.jsx';

export default function AddHabit() {
  const navigate = useNavigate();
  const toast = useToast();
  const [busy, setBusy] = useState(false);

  const submit = async (values) => {
    setBusy(true);
    try {
      const { data } = await api.post('/habits', values);
      toast.success(`Added "${data.name}"`);
      navigate('/');
    } catch (e) {
      toast.error(errMsg(e));
      setBusy(false);
    }
  };

  return (
    <div className="form-page">
      <h1 className="page-title">Add a habit</h1>
      <div className="soft-card p-4">
        <HabitForm submitLabel="Add habit" busy={busy} onSubmit={submit} onCancel={() => navigate('/')} />
      </div>
    </div>
  );
}
