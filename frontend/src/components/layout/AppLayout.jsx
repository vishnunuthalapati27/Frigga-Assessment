import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="app-shell">
      {menuOpen && <button className="sidebar-backdrop" onClick={() => setMenuOpen(false)} aria-label="Close menu" />}
      <div className={menuOpen ? "sidebar-wrap open" : "sidebar-wrap"} onClick={(event) => {
        if (event.target.closest(".nav-link")) setMenuOpen(false);
      }}>
        <Sidebar />
      </div>
      <main className="main-shell">
        <Topbar onMenuClick={() => setMenuOpen(true)} />
        <div className="page-content"><Outlet /></div>
      </main>
    </div>
  );
}
