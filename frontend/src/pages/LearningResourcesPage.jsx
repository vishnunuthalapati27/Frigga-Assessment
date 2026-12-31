import { useEffect, useMemo, useState } from "react";
import { FiArrowUpRight, FiBookmark, FiBookOpen, FiCheck, FiExternalLink, FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";
import Notice from "../components/common/Notice";
import PageHeader from "../components/common/PageHeader";
import { useAuth } from "../context/AuthContext";
import api, { getErrorMessage } from "../services/api";

export default function LearningResourcesPage() {
  const { user } = useAuth();
  const targetCareerId = typeof user?.targetCareer === "string" ? user.targetCareer : user?.targetCareer?._id || "";
  const [career, setCareer] = useState(null);
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("");
  const [type, setType] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [status, setStatus] = useState("all");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState("");

  useEffect(() => {
    setLoading(true);
    api.get("/resources")
      .then(({ data }) => {
        setCareer(data.data.career);
        setResources(data.data.resources);
        setError("");
      })
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false));
  }, [targetCareerId]);

  const topics = useMemo(() => [...new Set(resources.map((resource) => resource.skill))].sort(), [resources]);
  const types = useMemo(() => [...new Set(resources.map((resource) => resource.type))].sort(), [resources]);
  const difficulties = useMemo(() => [...new Set(resources.map((resource) => resource.difficulty))].sort(), [resources]);
  const filteredResources = resources.filter((resource) => {
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || [resource.title, resource.description, resource.provider, resource.skill]
      .some((value) => value.toLowerCase().includes(query));
    const matchesStatus = status === "all" ||
      (status === "bookmarked" && resource.progress.bookmarked) ||
      (status === "completed" && resource.progress.completed);
    return matchesSearch &&
      (!topic || resource.skill === topic) &&
      (!type || resource.type === type) &&
      (!difficulty || resource.difficulty === difficulty) &&
      matchesStatus;
  });

  const updateProgress = async (resource, field) => {
    setSavingId(resource._id);
    setError("");
    try {
      const { data } = await api.patch(`/resources/${resource._id}/progress`, {
        [field]: !resource.progress[field]
      });
      setResources((current) => current.map((item) =>
        item._id === resource._id ? data.data.resource : item
      ));
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSavingId("");
    }
  };

  return (
    <div className="page-stack">
      <PageHeader eyebrow="LEARN BY DOING" title="Learning Resources" description="Curated documentation, tutorials and practice chosen for your career path." />
      <div className="resource-career-indicator panel">
        <span className="career-icon"><FiBookOpen /></span>
        <div><span className="eyebrow">CURRENT TARGET CAREER</span><strong>{career?.title || "No target career selected"}</strong></div>
        {!career && <Link className="text-link" to="/careers">Explore careers <FiArrowUpRight /></Link>}
      </div>
      {error && <Notice>{error}</Notice>}
      <div className="toolbar panel resource-filters">
        <label className="search-field"><FiSearch /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search title, provider or skill..." aria-label="Search learning resources" /></label>
        <select value={topic} onChange={(event) => setTopic(event.target.value)} aria-label="Filter by topic"><option value="">All topics</option>{topics.map((item) => <option key={item} value={item}>{item}</option>)}</select>
        <select value={type} onChange={(event) => setType(event.target.value)} aria-label="Filter by resource type"><option value="">All types</option>{types.map((item) => <option key={item} value={item}>{item}</option>)}</select>
        <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)} aria-label="Filter by difficulty"><option value="">All levels</option>{difficulties.map((item) => <option key={item} value={item}>{item}</option>)}</select>
        <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by learning status"><option value="all">All resources</option><option value="bookmarked">Bookmarked</option><option value="completed">Completed</option></select>
      </div>
      {loading ? <div className="loading-screen"><span className="spinner" />Finding resources for your career</div> : filteredResources.length ? (
        <div className="resource-grid">{filteredResources.map((resource) => <article className="panel resource-card" key={resource._id}>
          <div className="resource-card-top"><span className="resource-type">{resource.type}</span><span className="resource-provider">{resource.provider}</span></div>
          <span className="eyebrow resource-topic">{resource.skill}</span>
          <h3>{resource.title}</h3>
          <p>{resource.description}</p>
          <div className="resource-badges"><span className={`level-badge level-${resource.difficulty.toLowerCase()}`}>{resource.difficulty}</span><span className={`pricing-badge${resource.pricing === "Free" ? " pricing-free" : " pricing-paid"}`}>{resource.pricing}</span></div>
          <div className="resource-card-actions">
            <a className="button button-primary" href={resource.url} target="_blank" rel="noopener noreferrer">Open resource <FiExternalLink /></a>
            <button className={`icon-button resource-toggle${resource.progress.bookmarked ? " resource-toggle-active" : ""}`} type="button" disabled={savingId === resource._id} onClick={() => updateProgress(resource, "bookmarked")} aria-label={resource.progress.bookmarked ? "Remove bookmark" : "Bookmark resource"} title={resource.progress.bookmarked ? "Bookmarked" : "Bookmark"}><FiBookmark /></button>
            <button className={`icon-button resource-toggle${resource.progress.completed ? " resource-toggle-active" : ""}`} type="button" disabled={savingId === resource._id} onClick={() => updateProgress(resource, "completed")} aria-label={resource.progress.completed ? "Mark as not completed" : "Mark as completed"} title={resource.progress.completed ? "Completed" : "Mark as completed"}><FiCheck /></button>
          </div>
          {(resource.progress.bookmarked || resource.progress.completed) && <div className="resource-status">{resource.progress.bookmarked && <span><FiBookmark /> Bookmarked</span>}{resource.progress.completed && <span><FiCheck /> Completed</span>}</div>}
        </article>)}</div>
      ) : <div className="panel list-empty"><span className="empty-icon"><FiBookOpen /></span><h3>{resources.length ? "No resources match these filters" : career ? "No resources are available for this career yet" : "Choose a target career to get learning resources"}</h3><p>{resources.length ? "Try a different search or clear one or more filters." : career ? "Learning resources will appear after the resource catalog has been seeded." : "Your bookmarks and completed resources will remain available here when you change careers."}</p>{!career && <Link className="button button-secondary" to="/careers">Explore careers <FiArrowUpRight /></Link>}</div>}
    </div>
  );
}
