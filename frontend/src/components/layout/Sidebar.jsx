import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  FiActivity,
  FiBookOpen,
  FiCheckSquare,
  FiCompass,
  FiGrid,
  FiLogOut,
  FiTarget,
  FiTrendingUp,
  FiUser,
  FiZap
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import Notice from "../common/Notice";

const navigation = [
  { label: "Overview", path: "/", icon: FiGrid },
  { label: "My Skills", path: "/skills", icon: FiZap },
  { label: "Career Explorer", path: "/careers", icon: FiCompass },
  { label: "Skill Gap Analysis", path: "/analysis", icon: FiActivity },
  { label: "Learning Roadmaps", path: "/roadmaps", icon: FiBookOpen },
  { label: "Assessments", path: "/assessments", icon: FiCheckSquare },
  { label: "Learning Resources", path: "/resources", icon: FiBookOpen },
  { label: "Learning Goals", path: "/goals", icon: FiTarget },
  { label: "My Progress", path: "/progress", icon: FiTrendingUp }
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [logoutError, setLogoutError] = useState("");

  const handleLogout = async () => {
    setLogoutError("");
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      setLogoutError(error.response?.data?.message || "Could not log out. Please try again.");
    }
  };

  return (
    <aside className="sidebar">
      <NavLink className="brand" to="/" aria-label="SkillBridge home">
        <span className="brand-mark"><FiZap /></span>
        <span>Skill<span>Bridge</span></span>
      </NavLink>
      <div className="sidebar-label">WORKSPACE</div>
      <nav className="side-nav" aria-label="Main navigation">
        {navigation.map(({ label, path, icon: Icon }) => (
          <NavLink key={path} to={path} end={path === "/"} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        {logoutError && <Notice>{logoutError}</Notice>}
        <NavLink to="/settings" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
          <FiUser aria-hidden="true" /><span>Profile & settings</span>
        </NavLink>
        <div className="sidebar-user">
          <span className="avatar">{user?.name?.slice(0, 1).toUpperCase() || "S"}</span>
          <div className="sidebar-user-copy">
            <strong>{user?.name}</strong>
            <span>{user?.email}</span>
          </div>
          <button className="icon-button logout-button" type="button" onClick={handleLogout} aria-label="Log out" title="Log out">
            <FiLogOut />
          </button>
        </div>
      </div>
    </aside>
  );
}
