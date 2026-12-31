import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCheck, FiTarget, FiX } from "react-icons/fi";
import Notice from "../components/common/Notice";
import PageHeader from "../components/common/PageHeader";
import api, { getErrorMessage } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function AnalysisPage() {
  const { user } = useAuth();
  const [careers, setCareers] = useState([]);
  const [careerId, setCareerId] = useState(typeof user?.targetCareer === "string" ? user.targetCareer : user?.targetCareer?._id || "");
  const [analysis, setAnalysis] = useState(null);
  const [career, setCareer] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => { api.get("/careers").then(({ data }) => setCareers(data.data.careers)).catch((requestError) => setError(getErrorMessage(requestError))); }, []);
  useEffect(() => {
    if (!careerId) return;
    setLoading(true);
    Promise.all([api.get(`/careers/${careerId}`), api.post(`/careers/${careerId}/analyze`)])
      .then(([careerResponse, analysisResponse]) => {
        setCareer(careerResponse.data.data.career);
        setAnalysis(analysisResponse.data.data.analysis);
        setError("");
      })
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false));
  }, [careerId]);

  return (
    <div className="page-stack">
      <PageHeader eyebrow="KNOW YOUR NEXT MOVE" title="Skill Gap Analysis" description="See how your current skills compare with a career’s real requirements." />
      {error && <Notice>{error}</Notice>}
      <div className="panel analysis-picker"><div><FiTarget /><span><strong>Choose a career path</strong><small>Readiness is calculated from your saved skills.</small></span></div><select value={careerId} onChange={(event) => setCareerId(event.target.value)} aria-label="Choose career path"><option value="">Select a career</option>{careers.map((item) => <option key={item._id} value={item._id}>{item.title}</option>)}</select></div>
      {!careerId ? <div className="panel list-empty"><span className="empty-icon"><FiTarget /></span><h3>Choose a target to see your skill gap</h3><p>Browse careers and select one. Unrelated skills won’t affect your readiness score.</p><Link className="button button-secondary" to="/careers">Explore careers <FiArrowUpRight /></Link></div> : loading ? <div className="loading-screen"><span className="spinner" />Comparing your skills</div> : analysis && career && (
        <>
          <section className="analysis-hero panel"><div className="readiness-dial" style={{ "--readiness": `${analysis.readiness}%` }}><div><strong>{analysis.readiness}%</strong><span>career ready</span></div></div><div><span className="eyebrow">YOUR CURRENT MATCH</span><h3>{career.title}</h3><p>{analysis.matchedSkills.length} of {career.requiredSkills.length} required skills meet the expected proficiency.</p><div className="analysis-counts"><span className="count-match"><FiCheck /> {analysis.matchedSkills.length} matched</span><span className="count-improve"><FiTarget /> {analysis.skillsToImprove.length} to improve</span><span className="count-missing"><FiX /> {analysis.missingSkills.length} missing</span></div></div></section>
          <div className="analysis-columns">
            <section className="panel analysis-list"><div className="panel-heading"><div><span className="eyebrow">SKILL CHECKLIST</span><h3>Required skills</h3></div></div>{career.requiredSkills.map((requirement) => {
              const matched = analysis.matchedSkills.find((item) => item.name === requirement.name);
              const improve = analysis.skillsToImprove.find((item) => item.name === requirement.name);
              const missing = analysis.missingSkills.some((item) => item.name === requirement.name);
              return <div className="analysis-skill-row" key={requirement.name}><span className={`analysis-state ${matched ? "is-matched" : missing ? "is-missing" : "needs-work"}`}>{matched ? <FiCheck /> : missing ? <FiX /> : <FiTarget />}</span><span className="analysis-skill-copy"><strong>{requirement.name}</strong><small>{matched ? `You’re at ${matched.currentProficiency}` : improve ? `You’re at ${improve.currentProficiency} · target ${requirement.proficiency}` : `Target ${requirement.proficiency}`}</small></span><span className="level-badge">{requirement.proficiency}</span></div>;
            })}</section>
            <section className="panel analysis-recommendations"><span className="eyebrow">LEARNING PRIORITIES</span><h3>What to work on next</h3>{analysis.recommendations.length ? analysis.recommendations.map((item, index) => <div className="priority-card" key={item.skill}><span className="priority-index">0{index + 1}</span><div><strong>{item.skill}</strong><small>{item.action}</small></div><span className={`priority-label priority-${item.priority}`}>{item.priority}</span></div>) : <div className="all-matched"><FiCheck /><strong>You meet every listed requirement.</strong><span>Keep practicing and revisit your skills as you grow.</span></div>}<Link className="button button-secondary button-wide" to="/roadmaps">Build a learning roadmap <FiArrowUpRight /></Link></section>
          </div>
        </>
      )}
    </div>
  );
}
