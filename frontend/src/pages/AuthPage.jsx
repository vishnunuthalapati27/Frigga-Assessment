import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { FiArrowUpRight, FiZap } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../services/api";
import Notice from "../components/common/Notice";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      if (isRegister) await register(form);
      else await login({ email: form.email, password: form.password });
      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-story">
        <Link className="brand" to="/login"><span className="brand-mark"><FiZap /></span><span>skill<span>bridge</span></span></Link>
        <div className="auth-story-copy">
          <span className="pill"><span className="status-dot" /> BUILD YOUR NEXT CHAPTER</span>
          <h1>Bridge the gap between learning and your <span>dream career.</span></h1>
          <p>Know what you already bring, find the skills to grow, and make your next step count.</p>
        </div>
        <div className="story-foot"><span>LEARN WITH DIRECTION</span><FiArrowUpRight /></div>
      </section>
      <section className="auth-form-side">
        <div className="auth-form-wrap">
          <span className="eyebrow">SKILLBRIDGE ACCOUNT</span>
          <h2>{isRegister ? "Create your account" : "Welcome back"}</h2>
          <p className="text-muted">{isRegister ? "Start building a career path that fits you." : "Sign in to pick up where you left off."}</p>
          {error && <Notice>{error}</Notice>}
          <form onSubmit={handleSubmit} className="form-stack">
            {isRegister && <label>Full name<input autoComplete="name" name="name" value={form.name} onChange={update} minLength="2" maxLength="80" required placeholder="e.g. Alex Morgan" /></label>}
            <label>Email address<input autoComplete="email" name="email" type="email" value={form.email} onChange={update} maxLength="254" required placeholder="you@example.com" /></label>
            <label>Password<input autoComplete={isRegister ? "new-password" : "current-password"} name="password" type="password" value={form.password} onChange={update} minLength={isRegister ? 8 : 1} maxLength="128" required placeholder={isRegister ? "At least 8 characters" : "Enter your password"} /></label>
            <button className="button button-primary button-wide" disabled={submitting} type="submit">{submitting ? "Please wait..." : isRegister ? "Create account" : "Sign in"} <FiArrowUpRight /></button>
          </form>
          <p className="auth-switch">{isRegister ? "Already have an account?" : "New to SkillBridge?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</Link></p>
        </div>
      </section>
    </main>
  );
}
