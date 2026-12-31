import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiBookOpen, FiCheckCircle, FiTarget, FiZap } from "react-icons/fi";
import api, { getErrorMessage } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Notice from "../components/common/Notice";
import LoadingScreen from "../components/common/LoadingScreen";

function StatCard({ label, value, note, icon: Icon, tone }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon aria-hidden="true" /></div>
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
      <span className="stat-note">{note}</span>
    </article>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/analytics/dashboard")
      .then(({ data }) => setDashboard(data.data.dashboard))
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingScreen label="Loading your career overview" />;
  if (error) return <Notice>{error}</Notice>;

  const stats = dashboard || {};
  const distribution = stats.proficiencyDistribution || {};
  const total = stats.totalSkills || 0;
  const readiness = stats.careerAnalysis?.readiness ?? 0;
  const roadmap = stats.currentRoadmap;
  return (
    <div className="page-stack">
      <section className="welcome-panel">
        <div className="welcome-copy">
          <span className="eyebrow">YOUR NEXT STEP STARTS HERE</span>
          <h2>Good to see you, {user?.name?.split(" ")[0]} <span className="wave">✦</span></h2>
          <p>Small, focused progress adds up. Let’s keep moving toward your career goals.</p>
        </div>
        <Link className="button button-light" to="/analysis">Explore your readiness <FiArrowUpRight /></Link>
        <div className="welcome-orbit orbit-one" /><div className="welcome-orbit orbit-two" />
      </section>

      <section className="stats-grid" aria-label="Career statistics">
        <StatCard label="Skills tracked" value={total} note={`${stats.advancedSkills || 0} advanced or expert`} icon={FiZap} tone="violet" />
        <StatCard label="Career readiness" value={`${readiness}%`} note={stats.targetCareer?.title || "Choose a target career"} icon={FiTarget} tone="cyan" />
        <StatCard label="Active roadmaps" value={stats.activeRoadmaps || 0} note={`${stats.completedRoadmaps || 0} completed`} icon={FiBookOpen} tone="lime" />
        <StatCard label="Goals completed" value={stats.completedGoals || 0} note={`${stats.assessmentCount || 0} assessments taken`} icon={FiCheckCircle} tone="amber" />
      </section>

      <section className="dashboard-columns">
        <article className="panel">
          <div className="panel-heading"><div><span className="eyebrow">YOUR SKILLS</span><h3>Proficiency mix</h3></div><Link className="text-link" to="/skills">View skills <FiArrowUpRight /></Link></div>
          {total ? (
            <div className="distribution-list">
              {Object.entries(distribution).map(([level, count]) => (
                <div className="distribution-row" key={level}>
                  <span>{level}</span><div className="bar-track"><span className={`bar-fill bar-${level.toLowerCase()}`} style={{ width: `${Math.round((count / total) * 100)}%` }} /></div><strong>{count}</strong>
                </div>
              ))}
            </div>
          ) : <div className="empty-state"><span className="empty-icon"><FiZap /></span><h4>Your skills start here</h4><p>Add what you know to see your strengths and what to grow next.</p><Link className="button button-secondary" to="/skills">Add a skill <FiArrowUpRight /></Link></div>}
        </article>

        <article className="panel">
          <div className="panel-heading"><div><span className="eyebrow">IN PROGRESS</span><h3>Current roadmap</h3></div><Link className="text-link" to="/roadmaps">All roadmaps <FiArrowUpRight /></Link></div>
          {roadmap ? (
            <div className="roadmap-preview">
              <div className="roadmap-title-row"><span className="roadmap-mark"><FiBookOpen /></span><div><h4>{roadmap.title}</h4><span>{roadmap.currentStage || "All topics complete"}</span></div></div>
              <div className="progress-caption"><span>{roadmap.progress}% complete</span><span>{roadmap.stages?.length || 0} stages</span></div>
              <div className="bar-track progress-track"><span className="bar-fill bar-violet" style={{ width: `${roadmap.progress}%` }} /></div>
            </div>
          ) : <div className="empty-state compact"><span className="empty-icon"><FiBookOpen /></span><h4>No roadmap yet</h4><p>Turn a career goal into manageable learning stages.</p><Link className="button button-secondary" to="/roadmaps">Create a roadmap <FiArrowUpRight /></Link></div>}
        </article>
      </section>

      <section className="dashboard-columns lower-columns">
        <article className="panel">
          <div className="panel-heading"><div><span className="eyebrow">ASSESSMENTS</span><h3>Recent results</h3></div><Link className="text-link" to="/assessments">Practice now <FiArrowUpRight /></Link></div>
          {stats.recentAssessments?.length ? <div className="activity-list">{stats.recentAssessments.map((result) => (
            <div className="activity-item" key={result._id}><span className="activity-dot cyan-dot" /><div><strong>{result.quizId?.title || "Assessment"}</strong><span>{new Date(result.completedAt).toLocaleDateString()}</span></div><b className="score-pill">{result.score}%</b></div>
          ))}</div> : <div className="inline-empty"><p>No assessment results yet.</p><Link to="/assessments">Try a quiz <FiArrowUpRight /></Link></div>}
        </article>
        <article className="panel next-steps-panel">
          <span className="eyebrow">RECOMMENDED NEXT</span><h3>Keep your momentum</h3>
          {stats.careerAnalysis?.recommendations?.length ? (
            <div className="recommendation-list">{stats.careerAnalysis.recommendations.slice(0, 3).map((item) => <div key={item.skill} className="recommendation"><span className="recommendation-number">→</span><span><strong>{item.skill}</strong><small>{item.action}</small></span></div>)}</div>
          ) : <p className="text-muted">{stats.targetCareer ? "Your tracked skills match the selected career requirements." : "Choose a target career to get skill-based recommendations."}</p>}
          <Link className="button button-secondary button-wide" to={stats.targetCareer ? "/analysis" : "/careers"}>{stats.targetCareer ? "View skill analysis" : "Explore careers"} <FiArrowUpRight /></Link>
        </article>
      </section>
    </div>
  );
}
