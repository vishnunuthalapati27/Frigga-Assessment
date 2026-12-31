import { useEffect, useMemo, useState } from "react";
import { FiArrowUpRight, FiBookmark, FiCheck, FiCompass, FiSearch, FiTarget } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import Modal from "../components/common/Modal";
import Notice from "../components/common/Notice";
import PageHeader from "../components/common/PageHeader";
import api, { getErrorMessage } from "../services/api";

export default function CareersPage() {
  const { user, setUser } = useAuth();
  const [careers, setCareers] = useState([]);
  const [savedIds, setSavedIds] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [selected, setSelected] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get("/careers"), api.get("/careers/saved")])
      .then(([careerResponse, savedResponse]) => {
        setCareers(careerResponse.data.data.careers);
        setSavedIds(savedResponse.data.data.careers.map((career) => career._id));
      })
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => [...new Set(careers.map((career) => career.category))], [careers]);
  const visible = careers.filter((career) =>
    (!category || career.category === category) &&
    career.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  const toggleSaved = async (career) => {
    try {
      if (savedIds.includes(career._id)) {
        await api.delete(`/careers/${career._id}/save`);
        setSavedIds(savedIds.filter((id) => id !== career._id));
        setNotice(`${career.title} removed from saved careers.`);
      } else {
        await api.post(`/careers/${career._id}/save`);
        setSavedIds([...savedIds, career._id]);
        setNotice(`${career.title} saved.`);
      }
    } catch (requestError) { setError(getErrorMessage(requestError)); }
  };
  const setTarget = async (career) => {
    try {
      await api.put("/careers/target", { careerId: career._id });
      setUser({ ...user, targetCareer: career._id });
      setNotice(`${career.title} is now your target career.`);
    } catch (requestError) { setError(getErrorMessage(requestError)); }
  };
  const viewCareer = async (career) => {
    setSelected(career);
    setAnalysis(null);
    try {
      const { data } = await api.get(`/careers/${career._id}`);
      setSelected(data.data.career);
    } catch (requestError) { setError(getErrorMessage(requestError)); }
  };
  const runAnalysis = async (career) => {
    try {
      const { data } = await api.post(`/careers/${career._id}/analyze`);
      setAnalysis(data.data.analysis);
    } catch (requestError) { setError(getErrorMessage(requestError)); }
  };

  return (
    <div className="page-stack">
      <PageHeader eyebrow="FIND YOUR DIRECTION" title="Career Explorer" description="Explore roles, understand their skill expectations, and pick a path to work toward." />
      {error && <Notice>{error}</Notice>}{notice && <Notice variant="success">{notice}</Notice>}
      <div className="toolbar panel"><label className="search-field"><FiSearch /><input data-page-search value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search career paths..." aria-label="Search careers" /></label><select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by career category"><option value="">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></div>
      {loading ? <div className="loading-screen"><span className="spinner" />Finding career paths</div> : visible.length ? (
        <div className="career-grid">{visible.map((career) => {
          const isTarget = user?.targetCareer === career._id || user?.targetCareer?._id === career._id;
          const isSaved = savedIds.includes(career._id);
          return <article className={`career-card panel${isTarget ? " target-career" : ""}`} key={career._id}>
            <div className="career-card-top"><span className="career-icon"><FiCompass /></span><button className={`icon-button bookmark-button${isSaved ? " saved" : ""}`} type="button" onClick={() => toggleSaved(career)} aria-label={isSaved ? "Remove saved career" : "Save career"}><FiBookmark /></button></div>
            <span className="eyebrow">{career.category}</span><h3>{career.title}</h3><p>{career.description}</p>
            <div className="career-skill-count">{career.requiredSkills.length} core skills <span>·</span> {career.learningTopics.length} learning topics</div>
            <div className="career-card-actions"><button className="text-link" type="button" onClick={() => viewCareer(career)}>Explore role <FiArrowUpRight /></button>{isTarget ? <span className="target-tag"><FiCheck /> Your target</span> : <button className="subtle-action" type="button" onClick={() => setTarget(career)}><FiTarget /> Set target</button>}</div>
          </article>;
        })}</div>
      ) : <div className="panel list-empty"><span className="empty-icon"><FiCompass /></span><h3>{careers.length ? "No career paths match your search" : "Career paths haven’t been loaded yet"}</h3><p>{careers.length ? "Try another search or category." : "Career reference data is available after the database seed script has run."}</p></div>}

      {selected && <Modal title={selected.title} wide onClose={() => setSelected(null)}>
        <p className="modal-description">{selected.description}</p>
        {analysis && <div className="analysis-result"><div className="readiness-circle"><strong>{analysis.readiness}%</strong><span>ready</span></div><div><span className="eyebrow">YOUR MATCH</span><h3>{analysis.matchedSkills.length} of {selected.requiredSkills.length} skills meet the target</h3></div></div>}
        <div className="modal-section"><span className="eyebrow">SKILL REQUIREMENTS</span><div className="requirement-grid">{selected.requiredSkills.map((skill) => <div className="requirement-row" key={skill.name}><span>{skill.name}</span><span className={`level-badge level-${skill.proficiency.toLowerCase()}`}>{skill.proficiency}</span></div>)}</div></div>
        <div className="modal-section"><span className="eyebrow">RECOMMENDED LEARNING TOPICS</span><div className="topic-chip-list">{selected.learningTopics.map((topic) => <span className="topic-chip" key={topic}>{topic}</span>)}</div></div>
        {analysis && <div className="modal-section analysis-groups"><div><strong>Missing</strong>{analysis.missingSkills.map((skill) => <span key={skill.name}>{skill.name}</span>)}{!analysis.missingSkills.length && <span>None</span>}</div><div><strong>Build next</strong>{analysis.skillsToImprove.map((skill) => <span key={skill.name}>{skill.name} · {skill.requiredProficiency}</span>)}{!analysis.skillsToImprove.length && <span>None</span>}</div></div>}
        <div className="modal-actions"><button className="button button-secondary" onClick={() => toggleSaved(selected)}><FiBookmark /> {savedIds.includes(selected._id) ? "Saved" : "Save career"}</button><button className="button button-secondary" onClick={() => setTarget(selected)}><FiTarget /> Set as target</button><button className="button button-primary" onClick={() => runAnalysis(selected)}>Analyze my skills <FiArrowUpRight /></button></div>
      </Modal>}
    </div>
  );
}
