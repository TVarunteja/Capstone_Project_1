import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: real auth
    navigate("/products");
  };

  return (
    <div className="noelle">
      {/* Hero */}
      <section className="noelle-hero">
        {/* Overlay tint */}
        <div className="hero-overlay" />

        {/* Left copy */}
        <div className="hero-copy">
          <div className="eyebrow">NEW RELEASE</div>
          <h1 className="hero-h1">
            Metallics <span className="shine">Shine on</span>
          </h1>
          <p className="hero-p">
            Get to know our new eyeshadow palettes with a glossy finish,
            smooth lightweight feel and 10&nbsp;hour stay-on.
          </p>
        </div>

        {/* Login card (right) */}
        <div className="login-card">
          <h2>Welcome back</h2>
          <p className="muted">Sign in to continue</p>
          <form onSubmit={handleSubmit} className="login-form">
            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                value={pwd}
                onChange={(e) => setPwd(e.target.value)}
                placeholder="••••••••"
                required
              />
            </label>
            <button type="submit" className="btn-primary">Log In</button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => navigate("/signup")}
            >
              Create account
            </button>
          </form>
          <a href="#forgot" className="forgot">Forgot your password?</a>
        </div>
      </section>

      {/* Floating chat pill */}
      <button className="chat-pill" aria-label="Open chat">
        💬 <span>Let’s Chat!</span>
      </button>
    </div>
  );
}
