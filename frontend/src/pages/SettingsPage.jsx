import { useEffect, useState } from "react";
import { FiSave, FiTarget } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import api, { getErrorMessage } from "../services/api";
import Notice from "../components/common/Notice";

export default function SettingsPage() {
  const { user, setUser } = useAuth();
  const [profile, setProfile] = useState({ name: user.name, email: user.email });
  const [password, setPassword] = useState({ currentPassword: "", newPassword: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [careers, setCareers] = useState([]);
  const [selectedCareerId, setSelectedCareerId] = useState(
    typeof user.targetCareer === "string" ? user.targetCareer : user.targetCareer?._id || ""
  );
  const [savingCareer, setSavingCareer] = useState(false);
  const [careerMessage, setCareerMessage] = useState("");
  const [careerError, setCareerError] = useState("");
  const targetCareerId = typeof user.targetCareer === "string" ? user.targetCareer : user.targetCareer?._id || "";

  useEffect(() => {
    api.get("/careers")
      .then(({ data }) => setCareers(data.data.careers))
      .catch((requestError) => setCareerError(getErrorMessage(requestError)));
  }, []);

  useEffect(() => setSelectedCareerId(targetCareerId), [targetCareerId]);

  const saveProfile = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const { data } = await api.put("/users/profile", profile);
      setUser(data.data.user);
      setMessage("Your profile has been updated.");
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  };

  const changePassword = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const { data } = await api.put("/users/change-password", password);
      setPassword({ currentPassword: "", newPassword: "" });
      setMessage(data.message);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  };

  const updateCareer = async (event) => {
    event.preventDefault();
    setSavingCareer(true);
    setCareerError("");
    setCareerMessage("");
    try {
      const { data } = await api.put("/careers/target", { careerId: selectedCareerId });
      setUser({ ...user, targetCareer: data.data.career._id });
      setCareerMessage(`Your target career is now ${data.data.career.title}. Recommendations have been refreshed.`);
    } catch (requestError) {
      setCareerError(getErrorMessage(requestError));
    } finally {
      setSavingCareer(false);
    }
  };

  const currentCareer = careers.find((career) => career._id === targetCareerId);

  return (
    <div className="page-stack settings-page">
      <div className="page-intro"><span className="eyebrow">YOUR ACCOUNT</span><h2>Profile & settings</h2><p>Manage your personal information and keep your account secure.</p></div>
      {error && <Notice>{error}</Notice>}{message && <Notice variant="success">{message}</Notice>}
      <section className="panel settings-panel">
        <div className="panel-heading"><div><span className="eyebrow">CAREER PREFERENCES</span><h3>Your learning direction</h3></div><span className="career-icon"><FiTarget /></span></div>
        {careerError && <Notice>{careerError}</Notice>}
        {careerMessage && <Notice variant="success">{careerMessage}</Notice>}
        <form className="form-grid career-preferences-form" onSubmit={updateCareer}>
          <div className="current-career-indicator"><span>Current target career</span><strong>{currentCareer?.title || "No target career selected"}</strong></div>
          <label>Choose a target career<select value={selectedCareerId} onChange={(event) => setSelectedCareerId(event.target.value)} required>
            <option value="" disabled>Select a career</option>
            {careers.map((career) => <option key={career._id} value={career._id}>{career.title}</option>)}
          </select></label>
          <div className="form-actions"><button className="button button-primary" disabled={savingCareer || !selectedCareerId || selectedCareerId === targetCareerId} type="submit"><FiTarget /> {savingCareer ? "Updating..." : "Update Target Career"}</button></div>
        </form>
      </section>
      <section className="panel settings-panel">
        <div className="panel-heading"><div><span className="eyebrow">PERSONAL DETAILS</span><h3>Your profile</h3></div><span className="settings-avatar">{user.name?.slice(0, 1).toUpperCase()}</span></div>
        <form className="form-grid" onSubmit={saveProfile}>
          <label>Full name<input value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} minLength="2" maxLength="80" required /></label>
          <label>Email address<input type="email" value={profile.email} onChange={(event) => setProfile({ ...profile, email: event.target.value })} maxLength="254" required /></label>
          <div className="form-actions"><button className="button button-primary" disabled={saving} type="submit"><FiSave /> Save changes</button></div>
        </form>
      </section>
      <section className="panel settings-panel">
        <div className="panel-heading"><div><span className="eyebrow">ACCOUNT SECURITY</span><h3>Change password</h3></div></div>
        <form className="form-grid" onSubmit={changePassword}>
          <label>Current password<input type="password" autoComplete="current-password" value={password.currentPassword} onChange={(event) => setPassword({ ...password, currentPassword: event.target.value })} required /></label>
          <label>New password<input type="password" autoComplete="new-password" value={password.newPassword} onChange={(event) => setPassword({ ...password, newPassword: event.target.value })} minLength="8" maxLength="128" required /><small>Use at least 8 characters.</small></label>
          <div className="form-actions"><button className="button button-secondary" disabled={saving} type="submit"><FiSave /> Update password</button></div>
        </form>
        <div className="account-meta"><span>Account created</span><strong>{new Date(user.createdAt).toLocaleDateString()}</strong></div>
      </section>
    </div>
  );
}
