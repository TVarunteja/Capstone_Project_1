import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkStyle = ({ isActive }) => ({
    padding: "8px 12px",
    borderRadius: 10,
    textDecoration: "none",
    fontWeight: 600,
    letterSpacing: 0.6,
    color: "#f0e8e6",
    background: isActive ? "rgba(255,255,255,0.12)" : "transparent",
  });

  return (
    <header
      style={{
        height: 72,
        display: "grid",
        gridTemplateColumns: "1fr auto 1fr",
        alignItems: "center",
        padding: "0 24px",
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: "#6a3f40",
        borderBottom: "1px solid rgba(255,255,255,.08)",
      }}
    >
      {/* Left: brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <NavLink
          to="/"
          style={{ textDecoration: "none", color: "#fff", fontWeight: 800, fontSize: 26 }}
        >
          E-Commers
        </NavLink>
      </div>

      {/* Center: nav */}
      <nav style={{ display: "flex", gap: 28 }}>
        <NavLink to="/products" style={linkStyle}>SHOP ALL</NavLink>
        <NavLink to="/new" style={linkStyle}>NEW</NavLink>
        <NavLink to="/best" style={linkStyle}>BEST SELLERS</NavLink>
        <NavLink to="/face" style={linkStyle}>FACE</NavLink>
        <NavLink to="/lips" style={linkStyle}>LIPS</NavLink>
        <NavLink to="/eyes" style={linkStyle}>EYES</NavLink>
      </nav>

      {/* Right: auth + admin */}
      <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 10 }}>
        <NavLink
          to="/user"
          style={({ isActive }) => ({
            ...linkStyle({ isActive }),
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
          })}
        >
          <span
            aria-hidden
            style={{
              width: 30,
              height: 30,
              borderRadius: "50%",
              background: "rgba(255,255,255,.12)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            👤
          </span>
          <span>Log In</span>
        </NavLink>

        <NavLink to="/admin" style={linkStyle}>Admin</NavLink>
      </div>
    </header>
  );
}
