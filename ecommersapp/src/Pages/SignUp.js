import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

export default function Signup() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm]   = useState("");
  const [showPw, setShowPw]     = useState(false);
  const [errors, setErrors]     = useState({});

  const validate = () => {
    const e = {};
    if (!fullName.trim()) e.fullName = "Full name is required";
    if (!email.trim()) e.email = "Email is required";
    if (password.length < 8) e.password = "Password must be at least 8 characters";
    if (password !== confirm) e.confirm = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    // TODO: POST /auth/signup { fullName, email, password }
    alert(`Account created for: ${email}`);
    navigate("/user");
  };

  return (
    <div className="noelle">
      <section className="noelle-hero">
        <div className="hero-overlay" />

        {/* Left hero copy */}
        <div className="hero-copy">
          <div className="eyebrow">JOIN NOELLE</div>
          <h1 className="hero-h1">
            Beauty, <span className="shine">Personalized</span>
          </h1>
          <p className="hero-p">
            Create your account to save favorites, track orders, and get early access to new releases.
          </p>
        </div>

        {/* Signup card */}
        <div className="login-card">
          <h2>Create your account</h2>
          <p className="muted">Sign up to start shopping</p>

          <form onSubmit={handleSubmit} noValidate className="login-form">
            {/* Full name */}
            <label>
              Full Name
              <input
                className="input"
                type="text"
                placeholder="e.g., Alex Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                aria-invalid={!!errors.fullName}
                aria-describedby="err-fullname"
              />
            </label>
            {errors.fullName && (
              <div id="err-fullname" className="auth-note" style={{color:"#b91c1c"}}>{errors.fullName}</div>
            )}

            {/* Email */}
            <label>
              Email Address
              <input
                className="input"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-invalid={!!errors.email}
                aria-describedby="err-email"
              />
            </label>
            {errors.email && (
              <div id="err-email" className="auth-note" style={{color:"#b91c1c"}}>{errors.email}</div>
            )}

            {/* Password */}
            <label>
              Password
              <div style={{ position: "relative" }}>
                <input
                  className="input"
                  type={showPw ? "text" : "password"}
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  aria-invalid={!!errors.password}
                  aria-describedby="err-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(s => !s)}
                  style={{
                    position: "absolute", right: 10, top: 8,
                    background: "transparent", border: "none", cursor: "pointer"
                  }}
                  aria-label={showPw ? "Hide password" : "Show password"}
                >
                  {showPw ? "🙈" : "👁️"}
                </button>
              </div>
            </label>
            {errors.password && (
              <div id="err-password" className="auth-note" style={{color:"#b91c1c"}}>{errors.password}</div>
            )}

            {/* Confirm */}
            <label>
              Confirm Password
              <input
                className="input"
                type={showPw ? "text" : "password"}
                placeholder="Re-enter password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
                aria-invalid={!!errors.confirm}
                aria-describedby="err-confirm"
              />
            </label>
            {errors.confirm && (
              <div id="err-confirm" className="auth-note" style={{color:"#b91c1c"}}>{errors.confirm}</div>
            )}

            <button className="btn-primary" type="submit">Create Account</button>

            <div className="auth-links" style={{ justifyContent: "center" }}>
              <span style={{ color: "#6b7280" }}>Already have an account?</span>
              <Link to="/user">Sign in</Link>
            </div>
          </form>
        </div>
      </section>

      {/* Floating chat pill */}
      <button className="chat-pill" aria-label="Open chat">
        💬 <span>Let’s Chat!</span>
      </button>
    </div>
  );
}
