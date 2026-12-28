
import React from "react";
import "./Navbar.css";

function Navbar({ currentPage, onNavigate, user, onLogout }) {
  const links = [
    { label: "Home", page: "home" },
    { label: "My Garden", page: "garden" },
    { label: "Journal", page: "journal" },
    { label: "Self Care", page: "selfcare" }
  ];

  return (
    <nav className="main-navbar">
      <button
        className="main-navbar-logo"
        onClick={() => onNavigate("home")}
      >
        🌸 Bloom
      </button>

      <div className="main-navbar-links">
        {links.map((link) => (
          <button
            key={link.page}
            className={
              currentPage === link.page
                ? "main-nav-link active"
                : "main-nav-link"
            }
            onClick={() => onNavigate(link.page)}
          >
            {link.label}
          </button>
        ))}

        {user?.role === "admin" && (
          <button
            className={
              currentPage === "admin"
                ? "main-nav-link active"
                : "main-nav-link"
            }
            onClick={() => onNavigate("admin")}
          >
            Admin Panel
          </button>
        )}
      </div>

      <div className="navbar-account">
        {user ? (
          <>
            <span className="navbar-welcome">
              Hi, {user.name} 🌷
            </span>
            <button
              className="navbar-auth-button logout-button"
              onClick={onLogout}
            >
              Log Out
            </button>
          </>
        ) : (
          <>
            <button
              className="navbar-auth-button"
              onClick={() => onNavigate("login")}
            >
              Log In
            </button>
            <button
              className="navbar-auth-button signup-button"
              onClick={() => onNavigate("signup")}
            >
              Sign Up
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
