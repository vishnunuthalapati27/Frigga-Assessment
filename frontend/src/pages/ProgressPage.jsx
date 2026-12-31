import { useEffect, useState } from "react";
import { FiActivity, FiBookOpen, FiCheckCircle, FiTarget, FiTrendingUp, FiZap } from "react-icons/fi";
import Notice from "../components/common/Notice";
import PageHeader from "../components/common/PageHeader";
import api, { getErrorMessage } from "../services/api";

const levels = ["Beginner", "Intermediate", "Advanced", "Expert"];
export default function ProgressPage() {
  const [progress, setProgress] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => { api.get("/analytics/progress").then(({ data }) => setProgress(data.data.progress)).catch((requestError) => setError(getErrorMessage(requestError))).finally(() => setLoading(false)); }, []);

  if (loading) return <div className="loading-screen"><span className="spinner" />Putting your progress together</div>;
  if (error) return <Notice>{error}</Notice>;
  const distribution = progress.proficiencyDistribution || {};
  const total = progress.totalSkills || 0;
  const stats = [
    ["Skills tracked", progress.totalSkills, FiZap, "violet"],
    ["Career readiness", `${progress.careerReadiness}%`, FiTarget, "cyan"],
    ["Active roadmaps", progress.activeRoadmaps, FiBookOpen, "lime"],
    ["Goals completed", progress.completedGoals, FiCheckCircle, "amber"]
  ];
  return <div className="page-stack">
    <PageHeader eyebrow="REAL PROGRESS, OVER TIME" title="My Progress" description="A grounded view of the skills and learning activity you have recorded." />
    <div className="progress-stat-grid">{stats.map(([label, value, Icon, tone]) => <div className="panel progress-stat" key={label}><span className={`stat-icon ${tone}`}><Icon /></span><span>{label}</span><strong>{value ?? 0}</strong></div>)}</div>
    <div className="progress-columns">
      <section className="panel"><div className="panel-heading"><div><span className="eyebrow">SKILL DEVELOPMENT</span><h3>Proficiency distribution</h3></div></div>{total ? <div className="progress-bars">{levels.map((level) => <div className="progress-bar-row" key={level}><div><span>{level}</span><strong>{distribution[level] || 0}</strong></div><div className="bar-track"><span className={`bar-fill bar-${level.toLowerCase()}`} style={{ width: `${Math.round(((distribution[level] || 0) / total) * 100)}%` }} /></div></div>)}</div> : <div className="inline-empty"><p>Add skills to start your proficiency chart.</p></div>}</section>
      <section className="panel progress-assessment"><span className="eyebrow">QUIZ PRACTICE</span><h3>Assessment performance</h3><strong className="assessment-average">{progress.averageAssessmentScore || 0}<small>%</small></strong><p>{progress.assessmentCount ? `Average across ${progress.assessmentCount} recorded assessments.` : "Take a quiz to create your first assessment result."}</p><FiTrendingUp /></section>
    </div>
    <section className="panel"><div className="panel-heading"><div><span className="eyebrow">RECENT ACTIVITY</span><h3>Your learning timeline</h3></div><FiActivity className="panel-heading-icon" /></div>{progress.recentActivity?.length ? <div className="timeline">{progress.recentActivity.map((item, index) => <div className="timeline-row" key={`${item.type}-${item.at}-${index}`}><span className={`timeline-dot timeline-${item.type}`} /><div><strong>{item.title}</strong><span>{new Date(item.at).toLocaleString()}</span></div></div>)}</div> : <div className="panel-empty-inline"><span className="empty-icon"><FiActivity /></span><p>Your real skill, roadmap, goal and assessment updates will show here.</p></div>}</section>
  </div>;
}
