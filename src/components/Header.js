// Header.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import { auth, logout } from '../firebase';
import './Header.css';

function Header() {
  const [isMobile, setIsMobile] = useState(false);
  const [user, setUser] = useState(null);

  // Track login state
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <header className="header">
      <div className="logo">JobWise</div>

      <nav className={isMobile ? 'nav-links mobile' : 'nav-links'}>
        <Link to="/" onClick={() => setIsMobile(false)}>Features</Link>
        <Link to="/resume-builder" onClick={() => setIsMobile(false)}>Resume Builder</Link>
        <Link to="/job-matcher" onClick={() => setIsMobile(false)}>Job Matcher</Link>
        <Link to="/admin" onClick={() => setIsMobile(false)}>Admin</Link>
        <Link to="/dashboard" onClick={() => setIsMobile(false)}>Dashboard</Link>
        <Link to="/resume-history" onClick={() => setIsMobile(false)}>Resume History</Link>
        <Link to="/job-tracker" onClick={() => setIsMobile(false)}>Job Tracker</Link>

        {!user && (
          <>
            <Link to="/login" onClick={() => setIsMobile(false)}>Login</Link>
            <Link to="/register" onClick={() => setIsMobile(false)}>Register</Link>
          </>
        )}

        {user && (
          <>
            <span style={{ color: "#fff", margin: "0 10px" }}>
              Hi, {user.displayName || user.email}
            </span>
            <button
              onClick={logout}
              style={{
                padding: "0.3rem 0.8rem",
                fontSize: "14px",
                backgroundColor: "#ff4d4d",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        )}
      </nav>

      <div className="menu-icon" onClick={() => setIsMobile(!isMobile)}>
        {isMobile ? <FaTimes /> : <FaBars />}
      </div>
    </header>
  );
}

export default Header;