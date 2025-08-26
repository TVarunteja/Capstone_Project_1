import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); // important
    setErr("");

    // TODO: replace with real auth
    if (!email || !password) return setErr("Please enter email and password.");
    // Example demo lock:
    // if (email !== "admin@noelle.com" || password !== "admin123") {
    //   return setErr("Invalid credentials.");
    // }

    navigate("/admindashboard");
  };

  return (
    <div className="noelle">
      <section className="noelle-hero">
        <div className="hero-overlay" />

        <div className="hero-copy">
          <div className="eyebrow">ADMIN</div>
          <h1 className="hero-h1">
            Control <span className="shine">Center</span>
          </h1>
          <p className="hero-p">
            Manage products, orders, and releases with confidence.
          </p>
        </div>

        <div className="login-card">
          <h2>Admin Login</h2>
          <p className="muted">Restricted access</p>

          {err && (
            <div
              style={{
                background: "#fee2e2",
                color: "#991b1b",
                padding: "10px 12px",
                borderRadius: 12,
                marginBottom: 10,
                fontWeight: 600,
              }}
            >
              {err}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <label>
              Email
              <input
                type="email"
                placeholder="admin@noelle.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            <button type="submit" className="btn-primary">Admin Sign In</button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => { setEmail(""); setPassword(""); setErr(""); }}
            >
              Clear
            </button>
          </form>
        </div>
      </section>

      <button className="chat-pill" aria-label="Open chat">
        💬 <span>Let’s Chat!</span>
      </button>
    </div>
  );
}
