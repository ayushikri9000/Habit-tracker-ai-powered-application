import { useState } from 'react';
import { CATEGORIES, FREQUENCIES } from '../utils/constants.js';
import { todayStr } from '../utils/date.js';

const empty = () => ({ name: '', description: '', category: '', frequency: 'Daily', startDate: todayStr() });

export default function HabitForm({ initial, submitLabel, busy, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => ({ ...empty(), ...(initial || {}) }));
  const [errors, setErrors] = useState({});

  const set = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!values.name.trim()) er.name = 'Enter a habit name.';
    else if (values.name.trim().length > 100) er.name = 'Keep the name under 100 characters.';
    if (values.description.length > 500) er.description = 'Keep the description under 500 characters.';
    if (!values.category) er.category = 'Choose a category.';
    if (!values.frequency) er.frequency = 'Choose how often.';
    if (!values.startDate) er.startDate = 'Choose a start date.';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (validate()) onSubmit({ ...values, name: values.name.trim(), description: values.description.trim() });
  };

  const cls = (f) => `form-control${errors[f] ? ' is-invalid' : ''}`;

  return (
    <form onSubmit={submit} noValidate>
      <div className="mb-3">
        <label htmlFor="name" className="form-label">Habit name</label>
        <input id="name" className={cls('name')} value={values.name} onChange={set('name')} placeholder="Read for 20 minutes" maxLength={100} />
        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
      </div>

      <div className="mb-3">
        <label htmlFor="description" className="form-label">Description <span className="text-muted">(optional)</span></label>
        <textarea id="description" rows={3} className={cls('description')} value={values.description} onChange={set('description')} placeholder="Why this matters, or when you will do it" />
        {errors.description && <div className="invalid-feedback">{errors.description}</div>}
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <label htmlFor="category" className="form-label">Category</label>
          <select id="category" className={`form-select${errors.category ? ' is-invalid' : ''}`} value={values.category} onChange={set('category')}>
            <option value="">Select…</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          {errors.category && <div className="invalid-feedback">{errors.category}</div>}
        </div>
        <div className="col-md-4">
          <label htmlFor="frequency" className="form-label">Frequency</label>
          <select id="frequency" className={`form-select${errors.frequency ? ' is-invalid' : ''}`} value={values.frequency} onChange={set('frequency')}>
            {FREQUENCIES.map((f) => <option key={f}>{f}</option>)}
          </select>
          {errors.frequency && <div className="invalid-feedback">{errors.frequency}</div>}
        </div>
        <div className="col-md-4">
          <label htmlFor="startDate" className="form-label">Start date</label>
          <input id="startDate" type="date" className={cls('startDate')} value={values.startDate} onChange={set('startDate')} />
          {errors.startDate && <div className="invalid-feedback">{errors.startDate}</div>}
        </div>
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-accent px-4" disabled={busy}>
          {busy ? 'Saving…' : submitLabel}
        </button>
        <button type="button" className="btn btn-light" onClick={onCancel} disabled={busy}>Cancel</button>
      </div>
    </form>
  );
}
