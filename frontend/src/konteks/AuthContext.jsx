import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import {
  api,
  clearStoredSession,
  readStoredSession,
  roleHome,
  storeSession,
} from "../layanan/layananAkademik.js";

const AuthContext = React.createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = React.useState(
    () => readStoredSession().session?.user || null,
  );
  const [loading, setLoading] = React.useState(() =>
    Boolean(readStoredSession().session?.token),
  );

  React.useEffect(() => {
    let active = true;
    const { session } = readStoredSession();
    if (!session?.token) {
      setLoading(false);
      return undefined;
    }

    api
      .me()
      .then((currentUser) => {
        if (!active) return;
        const nextSession = { ...session, user: currentUser };
        const remember =
          window.localStorage.getItem("smk-akademik-session") !== null;
        storeSession(nextSession, remember);
        setUser(currentUser);
      })
      .catch(() => {
        if (active && !readStoredSession().session?.token) setUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  React.useEffect(() => {
    function expireSession() {
      clearStoredSession();
      setUser(null);
      setLoading(false);
    }
    window.addEventListener("smk:auth-expired", expireSession);
    return () => window.removeEventListener("smk:auth-expired", expireSession);
  }, []);

  const signIn = React.useCallback(async (credentials, remember = false) => {
    const result = await api.login(credentials);
    if (!result?.token || !result?.user?.role || !roleHome[result.user.role]) {
      throw new Error("Respons autentikasi tidak sesuai dengan kontrak API.");
    }
    const session = { token: result.token, user: result.user };
    storeSession(session, remember);
    setUser(result.user);
    return result.user;
  }, []);

  const signOut = React.useCallback(async () => {
    try {
      if (readStoredSession().session?.token) await api.logout();
    } catch {
      // The local session is cleared even when the server is unreachable.
    } finally {
      clearStoredSession();
      setUser(null);
    }
  }, []);

  const updateUser = React.useCallback((nextUser) => {
    const { session } = readStoredSession();
    if (!session) return;
    const remember =
      window.localStorage.getItem("smk-akademik-session") !== null;
    storeSession({ ...session, user: nextUser }, remember);
    setUser(nextUser);
  }, []);

  const value = React.useMemo(
    () => ({ user, loading, signIn, signOut, updateUser }),
    [user, loading, signIn, signOut, updateUser],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}

export function ProtectedRoute({ roles, children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading)
    return (
      <div className="auth-loading" role="status">
        Memeriksa sesi...
      </div>
    );
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (roles && !roles.includes(user.role)) {
    return <Navigate to={roleHome[user.role] || "/login"} replace />;
  }
  return children;
}

export function GuestRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading)
    return (
      <div className="auth-loading" role="status">
        Memeriksa sesi...
      </div>
    );
  if (user) return <Navigate to={roleHome[user.role] || "/login"} replace />;
  return children;
}
