import { useEffect, useState } from "react";
import { FiCalendar, FiCheck, FiEdit2, FiPlus, FiTarget, FiTrash2 } from "react-icons/fi";
import Modal from "../components/common/Modal";
import Notice from "../components/common/Notice";
import PageHeader from "../components/common/PageHeader";
import api, { getErrorMessage } from "../services/api";

const emptyGoal = { title: "", description: "", targetDate: "", status: "Pending", progress: 0 };
const dateInput = (value) => value ? new Date(value).toISOString().slice(0, 10) : "";

export default function GoalsPage() {
  const [goals, setGoals] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyGoal);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [progressDraft, setProgressDraft] = useState({});

  const load = async () => {
    try { const { data } = await api.get("/goals"); setGoals(data.data.goals); setProgressDraft({}); setError(""); }
    catch (requestError) { setError(getErrorMessage(requestError)); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  const openNew = () => { setForm(emptyGoal); setEditing("new"); };
  const openEdit = (goal) => { setForm({ title: goal.title, description: goal.description || "", targetDate: dateInput(goal.targetDate), status: goal.status, progress: goal.progress }); setEditing(goal._id); };
  const save = async (event) => {
    event.preventDefault(); setSaving(true); setError("");
    try {
      const payload = { ...form, targetDate: form.targetDate, progress: Number(form.progress) };
      if (editing === "new") await api.post("/goals", payload);
      else await api.put(`/goals/${editing}`, payload);
      setEditing(null); setNotice(editing === "new" ? "Goal created." : "Goal updated."); await load();
    } catch (requestError) { setError(getErrorMessage(requestError)); }
    finally { setSaving(false); }
  };
  const updateProgress = async (goal, progress) => {
    const nextProgress = Number(progress);
    const status = nextProgress === 100 ? "Completed" : nextProgress > 0 ? "In Progress" : "Pending";
    setError("");
    try {
      await api.put(`/goals/${goal._id}`, { title: goal.title, description: goal.description, targetDate: goal.targetDate, status, progress: nextProgress });
      setProgressDraft((current) => { const next = { ...current }; delete next[goal._id]; return next; });
      await load();
    } catch (requestError) {
      setProgressDraft((current) => ({ ...current, [goal._id]: goal.progress }));
      setError(getErrorMessage(requestError));
    }
  };
  const remove = async (goal) => {
    if (!window.confirm(`Delete goal "${goal.title}"?`)) return;
    try { await api.delete(`/goals/${goal._id}`); setNotice("Goal deleted."); await load(); }
    catch (requestError) { setError(getErrorMessage(requestError)); }
  };

  const today = new Date().toISOString().slice(0, 10);
  const goalDate = (goal) => new Date(goal.targetDate).toISOString().slice(0, 10);
  const upcoming = goals.filter((goal) => goal.status !== "Completed" && goalDate(goal) >= today);
  const overdue = goals.filter((goal) => goal.status !== "Completed" && goalDate(goal) < today);
  const completed = goals.filter((goal) => goal.status === "Completed");
  return (
    <div className="page-stack">
      <PageHeader eyebrow="MAKE LEARNING REAL" title="Learning Goals" description="Set a clear target, make steady progress and see important dates at a glance." action={<button className="button button-primary" onClick={openNew}><FiPlus /> New goal</button>} />
      {error && <Notice>{error}</Notice>}{notice && <Notice variant="success">{notice}</Notice>}
      <div className="goal-summary-grid"><div className="goal-summary panel"><span className="goal-summary-icon"><FiTarget /></span><span>Upcoming</span><strong>{upcoming.length}</strong></div><div className="goal-summary panel"><span className="goal-summary-icon overdue-icon"><FiCalendar /></span><span>Overdue</span><strong>{overdue.length}</strong></div><div className="goal-summary panel"><span className="goal-summary-icon completed-icon"><FiCheck /></span><span>Completed</span><strong>{completed.length}</strong></div></div>
      {loading ? <div className="loading-screen"><span className="spinner" />Loading your goals</div> : goals.length ? <div className="goals-list">{goals.map((goal) => {
        const late = goal.status !== "Completed" && goalDate(goal) < today;
        return <article className={`goal-card panel${late ? " goal-overdue" : ""}`} key={goal._id}>
          <div className="goal-main"><span className={`goal-check${goal.status === "Completed" ? " goal-checked" : ""}`}>{goal.status === "Completed" && <FiCheck />}</span><div><h3>{goal.title}</h3><p>{goal.description || "No description added."}</p><span className={`goal-date${late ? " overdue-text" : ""}`}><FiCalendar /> {late ? "Overdue · " : "Due "}{new Date(goal.targetDate).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</span></div></div>
          <div className="goal-progress"><div className="goal-status-line"><span className={`status-tag status-${goal.status.toLowerCase().replace(" ", "-")}`}>{goal.status}</span><strong>{progressDraft[goal._id] ?? goal.progress}%</strong></div><input aria-label={`Update progress for ${goal.title}`} type="range" min="0" max="100" step="5" value={progressDraft[goal._id] ?? goal.progress} disabled={goal.status === "Completed"} onChange={(event) => setProgressDraft({ ...progressDraft, [goal._id]: Number(event.target.value) })} /><div className="goal-actions"><button className="subtle-action" onClick={() => openEdit(goal)}><FiEdit2 /> Edit</button><button className="subtle-action danger-action" onClick={() => remove(goal)}><FiTrash2 /> Delete</button>{progressDraft[goal._id] !== undefined && <button className="subtle-action" onClick={() => updateProgress(goal, progressDraft[goal._id])}>Save progress</button>}</div></div>
        </article>;
      })}</div> : <div className="panel list-empty"><span className="empty-icon"><FiTarget /></span><h3>Your next milestone starts with a goal</h3><p>Set a focused learning goal and a target date to keep your progress moving.</p><button className="button button-secondary" onClick={openNew}><FiPlus /> Create a goal</button></div>}
      {editing && <Modal title={editing === "new" ? "Create a learning goal" : "Edit learning goal"} onClose={() => setEditing(null)}>{error && <Notice>{error}</Notice>}<form className="form-stack modal-form" onSubmit={save}><label>Goal title<input required maxLength="120" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="e.g. Build a React portfolio project" /></label><label>Description <span className="optional-label">Optional</span><textarea rows="3" maxLength="500" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label><label>Target date<input type="date" required value={form.targetDate} onChange={(event) => setForm({ ...form, targetDate: event.target.value })} /></label><label>Progress<input type="number" min="0" max="100" step="5" value={form.progress} onChange={(event) => setForm({ ...form, progress: Number(event.target.value), status: Number(event.target.value) === 100 ? "Completed" : Number(event.target.value) > 0 ? "In Progress" : "Pending" })} /></label><label>Status<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value, progress: event.target.value === "Completed" ? 100 : form.progress === 100 ? 95 : form.progress })}><option>Pending</option><option>In Progress</option><option>Completed</option></select></label><button className="button button-primary button-wide" disabled={saving}>{saving ? "Saving..." : "Save goal"}</button></form></Modal>}
    </div>
  );
}
