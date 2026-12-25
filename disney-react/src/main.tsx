import { StrictMode, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import App from "./DisneyApp.tsx";
import { Login, Register } from "./Auth.tsx";
import Chat from "./Chat.tsx";

function Root() {
  const [user, setUser] = useState<{username: string; email: string; id: number} | null>(() => {
    try { return JSON.parse(localStorage.getItem("user") || "null"); } catch { return null; }
  });
  const [page, setPage] = useState(window.location.pathname);

  useEffect(() => {
    const handler = () => setPage(window.location.pathname);
    window.addEventListener("popstate", handler);
    return () => window.removeEventListener("popstate", handler);
  }, []);

  const handleLogin = (u: {username: string; email: string; id: number}) => {
    setUser(u);
    window.history.pushState({}, "", "/");
    setPage("/");
  };

  // A user can create or switch to another account at any time.
  if (page === "/register") return <Register onLogin={handleLogin} />;
  if (!user) return <Login onLogin={handleLogin} />;
  return (
    <>
      <App
        user={user}
        onLogout={() => {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setUser(null);
          window.history.pushState({}, "", "/login");
          setPage("/login");
        }}
        onRegisterAnother={() => {
          window.history.pushState({}, "", "/register");
          setPage("/register");
        }}
      />
      <Chat user={user} />
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode><Root /></StrictMode>
);
