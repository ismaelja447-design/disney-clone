import { useState } from "react";
import "./Auth.css";

type User = { username: string; email: string; id: number };
type Props = { onLogin: (user: User) => void };

export function Login({ onLogin }: Props) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const togglePassword = () => setShowPassword((prev) => !prev);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!form.email.trim() || !form.password) {
      return setError("Email va parolni kiriting");
    }

    setLoading(true);
    try {
      const stored = localStorage.getItem("disney-users");
      const users: Array<{ id: number; username: string; email: string; password: string }> = stored
        ? JSON.parse(stored)
        : [];

      const found = users.find((user) => user.email.toLowerCase() === form.email.trim().toLowerCase());
      if (!found || found.password !== form.password) {
        return setError("Email yoki parol noto'g'ri");
      }

      const user = { id: found.id, username: found.username, email: found.email };
      localStorage.setItem("token", `fake-token-${user.id}`);
      localStorage.setItem("user", JSON.stringify(user));
      onLogin(user);
    } catch (err) {
      setError("Kirish jarayonida xato yuz berdi");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Kirish</h2>
        <p className="auth-subtitle">Disney dunyosiga qayta xush kelibsiz. Hisobingizga kirib, sevimli filmlaringizni kashf eting.</p>
        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            className="auth-input"
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
          />
          <div className="password-field">
            <input
              className="auth-input"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Parol"
              value={form.password}
              onChange={handleChange}
              autoComplete="current-password"
            />
            <button
              type="button"
              className="password-toggle"
              onClick={togglePassword}
              aria-label={showPassword ? "Parolni yashirish" : "Parolni ko'rsatish"}
            >
              {showPassword ? (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 1l22 22" />
                  <path d="M10.58 10.58a3 3 0 0 0 4.24 4.24" />
                  <path d="M9.88 5.48A9.845 9.845 0 0 1 12 5c5.52 0 10 4.48 10 10a9.85 9.85 0 0 1-2.52 6.12" />
                  <path d="M3.24 3.24A9.95 9.95 0 0 0 2 12c0 5.52 4.48 10 10 10 1.86 0 3.61-.57 5.08-1.56" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
          <button className="auth-button" type="submit" disabled={loading}>
            {loading ? "Kutilmoqda..." : "Kirish"}
          </button>
        </form>

        <p className="auth-footer">
          Akkaunt yo'qmi? <a href="/register">Ro'yxatdan o'ting</a>
        </p>
      </div>
    </div>
  );
}

export function Register({ onLogin }: Props) {
  const [form, setForm] = useState({ username: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const togglePassword = () => setShowPassword((prev) => !prev);
  const toggleConfirmPassword = () => setShowConfirmPassword((prev) => !prev);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (form.username.trim().length < 2) {
      return setError("Foydalanuvchi nomi kamida 2 ta belgidan iborat bo‘lsin");
    }
    if (!form.email.trim()) {
      return setError("Email manzilini kiriting");
    }
    if (form.password.length < 8) {
      return setError("Parol kamida 8 ta belgidan iborat bo‘lsin");
    }
    if (form.password !== form.confirmPassword) {
      return setError("Parollar bir xil emas");
    }

    setLoading(true);
    try {
      const stored = localStorage.getItem("disney-users");
      const users: Array<{ id: number; username: string; email: string; password: string }> = stored
        ? JSON.parse(stored)
        : [];

      const emailExists = users.some((user) => user.email.toLowerCase() === form.email.trim().toLowerCase());
      if (emailExists) {
        return setError("Bu email bilan allaqachon ro'yxatdan o'tilgan");
      }

      const nextId = users.length ? Math.max(...users.map((user) => user.id)) + 1 : 1;
      const newUser = {
        id: nextId,
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
      };
      users.push(newUser);
      localStorage.setItem("disney-users", JSON.stringify(users));
      const user = { id: newUser.id, username: newUser.username, email: newUser.email };
      localStorage.setItem("token", `fake-token-${user.id}`);
      localStorage.setItem("user", JSON.stringify(user));
      onLogin(user);
    } catch (err) {
      setError("Ro‘yxatdan o‘tishda xato yuz berdi");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Ro'yxatdan o'tish</h2>
        <p className="auth-subtitle">Yangi hisob oching va Disney katalogidagi eng yaxshi kontentlarni o'z ro'yxatingizga qo'shing.</p>
        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            className="auth-input"
            name="username"
            type="text"
            placeholder="Foydalanuvchi nomi"
            value={form.username}
            onChange={handleChange}
            autoComplete="username"
          />
          <input
            className="auth-input"
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
          />
          <div className="password-field">
            <input
              className="auth-input"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Parol"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
            />
            <button
              type="button"
              className="password-toggle"
              onClick={togglePassword}
              aria-label={showPassword ? "Parolni yashirish" : "Parolni ko'rsatish"}
            >
              {showPassword ? (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 1l22 22" />
                  <path d="M10.58 10.58a3 3 0 0 0 4.24 4.24" />
                  <path d="M9.88 5.48A9.845 9.845 0 0 1 12 5c5.52 0 10 4.48 10 10a9.85 9.85 0 0 1-2.52 6.12" />
                  <path d="M3.24 3.24A9.95 9.95 0 0 0 2 12c0 5.52 4.48 10 10 10 1.86 0 3.61-.57 5.08-1.56" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
          <div className="password-field">
            <input
              className="auth-input"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Parolni tasdiqlang"
              value={form.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
            />
            <button
              type="button"
              className="password-toggle"
              onClick={toggleConfirmPassword}
              aria-label={showConfirmPassword ? "Tasdiqlash parolini yashirish" : "Tasdiqlash parolini ko'rsatish"}
            >
              {showConfirmPassword ? (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 1l22 22" />
                  <path d="M10.58 10.58a3 3 0 0 0 4.24 4.24" />
                  <path d="M9.88 5.48A9.845 9.845 0 0 1 12 5c5.52 0 10 4.48 10 10a9.85 9.85 0 0 1-2.52 6.12" />
                  <path d="M3.24 3.24A9.95 9.95 0 0 0 2 12c0 5.52 4.48 10 10 10 1.86 0 3.61-.57 5.08-1.56" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
          <button className="auth-button" type="submit" disabled={loading}>
            {loading ? "Kutilmoqda..." : "Ro'yxatdan o'tish"}
          </button>
        </form>

        <p className="auth-footer">
          Akkaunt bormi? <a href="/login">Kirish</a>
        </p>
      </div>
    </div>
  );
}
