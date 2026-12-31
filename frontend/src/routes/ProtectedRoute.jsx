import { Link, Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoadingScreen from "../components/common/LoadingScreen";
import Notice from "../components/common/Notice";

export default function ProtectedRoute() {
  const { user, loading, authError, retryAuthentication } = useAuth();
  const location = useLocation();
  if (loading) return <LoadingScreen label="Checking your account" />;
  if (!user && authError) {
    return (
      <main className="auth-retry">
        <section className="panel auth-retry-panel">
          <span className="eyebrow">ACCOUNT CONNECTION</span>
          <h1>We couldn’t check your session</h1>
          <Notice>{authError}</Notice>
          <button className="button button-primary" type="button" onClick={retryAuthentication}>Try again</button>
          <Link className="text-link" to="/login">Go to sign in</Link>
        </section>
      </main>
    );
  }
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  return <Outlet />;
}
