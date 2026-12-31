import { useEffect, useState } from "react";
import { FiBookOpen, FiCheck, FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Modal from "../components/common/Modal";
import Notice from "../components/common/Notice";
import PageHeader from "../components/common/PageHeader";
import api, { getErrorMessage } from "../services/api";

const blankRoadmap = { title: "", targetCareer: "", description: "", stages: [{ title: "New stage", topics: [{ title: "First learning topic" }] }] };

export default function RoadmapsPage() {
  const { user } = useAuth();
  const targetCareerId = typeof user?.targetCareer === "string" ? user.targetCareer : user?.targetCareer?._id || "";
  const [roadmaps, setRoadmaps] = useState([]);
  const [recommendation, setRecommendation] = useState(null);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blankRoadmap);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [usingRecommendation, setUsingRecommendation] = useState(false);

  const load = async () => {
    try {
      const requests = [api.get("/roadmaps")];
      if (targetCareerId) requests.push(api.get("/roadmaps/recommended"));
      const [roadmapResponse, recommendationResponse] = await Promise.all(requests);
      setRoadmaps(roadmapResponse.data.data.roadmaps);
      setRecommendation(recommendationResponse?.data.data || null);
      setError("");
    }
    catch (requestError) { setError(getErrorMessage(requestError)); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, [targetCareerId]);

  const openNew = () => {
    setEditing("new");
    setForm(structuredClone(blankRoadmap));
    setError("");
  };
  const useRecommendedRoadmap = async () => {
    setUsingRecommendation(true);
    setError("");
    try {
      const { data } = await api.post("/roadmaps/recommended");
      setNotice(data.data.created ? "Career roadmap added to your learning history." : "Your active roadmap is already in your learning history.");
      await load();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setUsingRecommendation(false);
    }
  };
  const openEdit = (roadmap) => {
    setEditing(roadmap._id);
    setForm({ title: roadmap.title, targetCareer: roadmap.targetCareer, description: roadmap.description, status: roadmap.status, stages: roadmap.stages.map((stage) => ({ title: stage.title, topics: stage.topics.map(({ title, completed }) => ({ title, completed })) })) });
  };
  const save = async (event) => {
    event.preventDefault(); setSaving(true); setError("");
    try {
      if (editing === "new") await api.post("/roadmaps", form);
      else await api.put(`/roadmaps/${editing}`, form);
      setEditing(null); setNotice(editing === "new" ? "Roadmap created." : "Roadmap updated."); await load();
    } catch (requestError) { setError(getErrorMessage(requestError)); }
    finally { setSaving(false); }
  };
  const toggleTopic = async (roadmap, topicId) => {
    const stages = roadmap.stages.map((stage) => ({
      title: stage.title,
      topics: stage.topics.map((topic) => ({ title: topic.title, completed: topic._id === topicId ? !topic.completed : topic.completed }))
    }));
    try {
      await api.put(`/roadmaps/${roadmap._id}`, { title: roadmap.title, targetCareer: roadmap.targetCareer, description: roadmap.description, status: roadmap.status, stages });
      await load();
    } catch (requestError) { setError(getErrorMessage(requestError)); }
  };
  const remove = async (roadmap) => {
    if (!window.confirm(`Delete "${roadmap.title}"? This cannot be undone.`)) return;
    try { await api.delete(`/roadmaps/${roadmap._id}`); setNotice("Roadmap deleted."); await load(); }
    catch (requestError) { setError(getErrorMessage(requestError)); }
  };
  const updateStage = (index, key, value) => setForm((current) => ({ ...current, stages: current.stages.map((stage, currentIndex) => currentIndex === index ? { ...stage, [key]: value } : stage) }));
  const updateTopic = (stageIndex, topicIndex, key, value) => setForm((current) => ({ ...current, stages: current.stages.map((stage, currentStage) => currentStage !== stageIndex ? stage : { ...stage, topics: stage.topics.map((topic, currentTopic) => currentTopic === topicIndex ? { ...topic, [key]: value } : topic) }) }));

  return (
    <div className="page-stack">
      <PageHeader eyebrow="LEARN WITH A PLAN" title="Learning Roadmaps" description="Break a big career goal into stages and practical learning topics." action={<button className="button button-primary" onClick={() => openNew()}><FiPlus /> New roadmap</button>} />
      {error && <Notice>{error}</Notice>}{notice && <Notice variant="success">{notice}</Notice>}
      {!loading && recommendation && <div className="roadmap-template-banner"><div><span className="eyebrow">RECOMMENDED FOR {recommendation.career.title.toUpperCase()}</span><strong>{recommendation.template.title}</strong><small>{recommendation.template.description} · {recommendation.template.stages.length} ordered stages{recommendation.activeRoadmap ? ` · ${recommendation.activeRoadmap.progress}% complete` : ""}</small></div><button className="button button-secondary" disabled={usingRecommendation} onClick={useRecommendedRoadmap}>{usingRecommendation ? "Adding..." : "Use this roadmap"} <FiBookOpen /></button></div>}
      {!loading && !recommendation && !targetCareerId && <div className="roadmap-template-banner"><div><span className="eyebrow">PERSONALIZE YOUR ROADMAP</span><strong>Choose a target career to get a learning path</strong><small>Your existing roadmaps remain available if you change careers.</small></div><Link className="button button-secondary" to="/careers">Explore careers <FiBookOpen /></Link></div>}
      {loading ? <div className="loading-screen"><span className="spinner" />Loading your roadmaps</div> : roadmaps.length ? <div className="roadmap-list">{roadmaps.map((roadmap) => (
        <article className="panel roadmap-card" key={roadmap._id}>
          <div className="roadmap-card-heading"><span className="career-icon"><FiBookOpen /></span><div className="roadmap-card-title"><h3>{roadmap.title}</h3><span>{roadmap.targetCareer || "Personal learning plan"} · {roadmap.status}</span></div><span className="roadmap-progress-percent">{roadmap.progress}%</span><div className="roadmap-actions"><button className="icon-button" onClick={() => openEdit(roadmap)} aria-label="Edit roadmap"><FiEdit2 /></button><button className="icon-button danger-action" onClick={() => remove(roadmap)} aria-label="Delete roadmap"><FiTrash2 /></button></div></div>
          <div className="bar-track progress-track"><span className="bar-fill bar-violet" style={{ width: `${roadmap.progress}%` }} /></div>
          <div className="roadmap-stage-list">{roadmap.stages.map((stage, stageIndex) => <section className="roadmap-stage" key={stage._id}><div className="stage-heading"><span className={`stage-number${stage.topics.length && stage.topics.every((topic) => topic.completed) ? " stage-done" : ""}`}>{stage.topics.length && stage.topics.every((topic) => topic.completed) ? <FiCheck /> : String(stageIndex + 1).padStart(2, "0")}</span><h4>{stage.title}</h4><small>{stage.topics.filter((topic) => topic.completed).length}/{stage.topics.length}</small></div><div className="stage-topics">{stage.topics.map((topic) => <label className={`topic-check${topic.completed ? " topic-complete" : ""}`} key={topic._id}><input type="checkbox" checked={topic.completed} onChange={() => toggleTopic(roadmap, topic._id)} /><span>{topic.title}</span></label>)}</div></section>)}</div>
        </article>
      ))}</div> : null}
      {editing && <Modal title={editing === "new" ? "Create a roadmap" : "Edit roadmap"} wide onClose={() => setEditing(null)}>
        {error && <Notice>{error}</Notice>}
        <form className="form-stack modal-form roadmap-editor" onSubmit={save}>
          <div className="form-grid"><label>Roadmap title<input maxLength="120" required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></label><label>Target career<input maxLength="100" value={form.targetCareer} onChange={(event) => setForm({ ...form, targetCareer: event.target.value })} placeholder="e.g. MERN Stack Developer" /></label></div>
          <label>Description<textarea rows="2" maxLength="500" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
          {form.stages.map((stage, index) => <section className="editor-stage" key={index}><div className="editor-stage-head"><label>Stage {index + 1}<input required maxLength="120" value={stage.title} onChange={(event) => updateStage(index, "title", event.target.value)} /></label><button className="subtle-action danger-action" type="button" onClick={() => setForm({ ...form, stages: form.stages.filter((_, stageIndex) => stageIndex !== index) })}><FiTrash2 /> Remove stage</button></div>{stage.topics.map((topic, topicIndex) => <div className="editor-topic" key={topicIndex}><input required maxLength="160" value={topic.title} aria-label={`Stage ${index + 1} topic ${topicIndex + 1}`} onChange={(event) => updateTopic(index, topicIndex, "title", event.target.value)} /><button className="icon-button danger-action" type="button" onClick={() => updateStage(index, "topics", stage.topics.filter((_, current) => current !== topicIndex))} aria-label="Remove topic"><FiTrash2 /></button></div>)}<button className="subtle-action" type="button" onClick={() => updateStage(index, "topics", [...stage.topics, { title: "", completed: false }])}><FiPlus /> Add topic</button></section>)}
          <button className="subtle-action" type="button" onClick={() => setForm({ ...form, stages: [...form.stages, { title: "", topics: [] }] })}><FiPlus /> Add stage</button>
          {editing !== "new" && <label>Status<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}><option value="active">Active</option><option value="paused">Paused</option><option value="completed">Completed</option></select></label>}
          <button className="button button-primary button-wide" disabled={saving}>{saving ? "Saving..." : "Save roadmap"}</button>
        </form>
      </Modal>}
    </div>
  );
}
