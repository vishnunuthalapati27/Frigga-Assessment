import { FiBell, FiMenu, FiSearch } from "react-icons/fi";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const titles = {
  "/": "Overview",
  "/skills": "My Skills",
  "/careers": "Career Explorer",
  "/analysis": "Skill Gap Analysis",
  "/roadmaps": "Learning Roadmaps",
  "/assessments": "Assessments",
  "/resources": "Learning Resources",
  "/goals": "Learning Goals",
  "/progress": "My Progress",
  "/settings": "Profile & Settings"
};

export default function Topbar({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const title = titles[location.pathname] || "SkillBridge";
  return (
    <header className="topbar">
      <div className="topbar-heading">
        <button className="icon-button mobile-menu" type="button" onClick={onMenuClick} aria-label="Open menu"><FiMenu /></button>
        <div>
          <span className="eyebrow">YOUR CAREER WORKSPACE</span>
          <h1>{title}</h1>
        </div>
      </div>
      <div className="topbar-actions">
        <button className="icon-button search-toggle" type="button" onClick={() => navigate("/skills")} aria-label="Search skills"><FiSearch /></button>
        <button className="icon-button notification-button" type="button" onClick={() => navigate("/goals")} aria-label="View learning deadlines"><FiBell /></button>
        <div className="topbar-user">
          <span className="avatar">{user?.name?.slice(0, 1).toUpperCase() || "S"}</span>
          <span>{user?.name?.split(" ")[0]}</span>
        </div>
      </div>
    </header>
  );
}
