import { useEffect, useState } from "react";
import { FiEdit2, FiPlus, FiSearch, FiTrash2, FiZap } from "react-icons/fi";
import Modal from "../components/common/Modal";
import Notice from "../components/common/Notice";
import PageHeader from "../components/common/PageHeader";
import api, { getErrorMessage } from "../services/api";

const categories = ["Programming Languages", "Frontend Development", "Backend Development", "Databases", "Frameworks and Libraries", "Tools and Others"];
const levels = ["Beginner", "Intermediate", "Advanced", "Expert"];
const proficiencyScore = { Beginner: 1, Intermediate: 2, Advanced: 3, Expert: 4 };
const emptySkill = { name: "", category: categories[0], proficiency: "Beginner", description: "" };

export default function SkillsPage() {
  const [skills, setSkills] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [proficiency, setProficiency] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptySkill);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadSkills = async () => {
    try {
      const { data } = await api.get("/skills", { params: { search: search || undefined, category: category || undefined, proficiency: proficiency || undefined } });
      setSkills(data.data.skills);
      setError("");
    } catch (requestError) { setError(getErrorMessage(requestError)); }
    finally { setLoading(false); }
  };
  useEffect(() => { loadSkills(); }, [search, category, proficiency]);

  const openNew = () => { setEditing("new"); setForm(emptySkill); setError(""); };
  const openEdit = (skill) => { setEditing(skill._id); setForm({ name: skill.name, category: skill.category, proficiency: skill.proficiency, description: skill.description || "" }); setError(""); };
  const saveSkill = async (event) => {
    event.preventDefault();
    setSaving(true); setError("");
    try {
      if (editing === "new") await api.post("/skills", form);
      else await api.put(`/skills/${editing}`, form);
      setEditing(null); setNotice(editing === "new" ? "Skill added to your profile." : "Skill updated.");
      await loadSkills();
    } catch (requestError) { setError(getErrorMessage(requestError)); }
    finally { setSaving(false); }
  };
  const removeSkill = async (skill) => {
    if (!window.confirm(`Remove ${skill.name} from your skills?`)) return;
    try { await api.delete(`/skills/${skill._id}`); setNotice(`${skill.name} removed.`); await loadSkills(); }
    catch (requestError) { setError(getErrorMessage(requestError)); }
  };
  const strongestSkill = [...skills].sort((a, b) => proficiencyScore[b.proficiency] - proficiencyScore[a.proficiency])[0];
  const growthSkill = [...skills].sort((a, b) => proficiencyScore[a.proficiency] - proficiencyScore[b.proficiency])[0];

  return (
    <div className="page-stack">
      <PageHeader eyebrow="YOUR TOOLKIT" title="My Skills" description="Keep an honest picture of what you know and what you’re growing." action={<button className="button button-primary" type="button" onClick={openNew}><FiPlus /> Add skill</button>} />
      {error && <Notice>{error}</Notice>}{notice && <Notice variant="success">{notice}</Notice>}
      <div className="toolbar panel">
        <label className="search-field"><FiSearch /><input data-page-search value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search skills..." aria-label="Search skills" /></label>
        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category"><option value="">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select>
        <select value={proficiency} onChange={(event) => setProficiency(event.target.value)} aria-label="Filter by proficiency"><option value="">All levels</option>{levels.map((item) => <option key={item}>{item}</option>)}</select>
      </div>
      {loading ? <div className="loading-screen"><span className="spinner" />Loading your skills</div> : skills.length ? (
        <>
        <div className="skill-highlights"><article className="panel skill-highlight"><span className="eyebrow">STRONGEST IN THIS VIEW</span><strong>{strongestSkill.name}</strong><span>{strongestSkill.proficiency}</span></article><article className="panel skill-highlight needs-improvement"><span className="eyebrow">ROOM TO GROW</span><strong>{growthSkill.name}</strong><span>{growthSkill.proficiency}</span></article></div>
        <div className="skills-grid">{skills.map((skill) => (
          <article className="skill-card panel" key={skill._id}>
            <div className="skill-card-top"><span className="skill-symbol"><FiZap /></span><span className={`level-badge level-${skill.proficiency.toLowerCase()}`}>{skill.proficiency}</span></div>
            <h3>{skill.name}</h3><span className="skill-category">{skill.category}</span>
            {skill.description && <p>{skill.description}</p>}
            <div className="skill-card-actions"><button type="button" className="subtle-action" onClick={() => openEdit(skill)}><FiEdit2 /> Edit</button><button type="button" className="subtle-action danger-action" onClick={() => removeSkill(skill)}><FiTrash2 /> Remove</button></div>
          </article>
        ))}</div>
        </>
      ) : <div className="panel list-empty"><span className="empty-icon"><FiZap /></span><h3>{search || category || proficiency ? "No skills match those filters" : "Your skills are ready to take shape"}</h3><p>{search || category || proficiency ? "Try a different search or clear one of the filters." : "Add a few skills to see where you’re strong and which areas can grow."}</p>{!search && !category && !proficiency && <button className="button button-secondary" onClick={openNew}><FiPlus /> Add your first skill</button>}</div>}

      {editing && <Modal title={editing === "new" ? "Add a skill" : "Edit skill"} onClose={() => setEditing(null)}>
        {error && <Notice>{error}</Notice>}
        <form className="form-stack modal-form" onSubmit={saveSkill}>
          <label>Skill name<input autoFocus maxLength="60" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="e.g. JavaScript" /></label>
          <label>Category<select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Proficiency<select value={form.proficiency} onChange={(event) => setForm({ ...form, proficiency: event.target.value })}>{levels.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Description <span className="optional-label">Optional</span><textarea rows="3" maxLength="500" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="A project or experience where you used it" /></label>
          <button className="button button-primary button-wide" disabled={saving}>{saving ? "Saving..." : editing === "new" ? "Add skill" : "Save changes"}</button>
        </form>
      </Modal>}
    </div>
  );
}
