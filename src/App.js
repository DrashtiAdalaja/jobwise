import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { auth, logout } from './firebase'; // ✅ Fixed import
import Login from './components/Login';
import Register from './components/Register';
import ResumeBuilder from './components/ResumeBuilder';
import JobMatcher from './components/JobMatcher';
import AdminPanel from './components/AdminPanel';
import Features from './components/Features';
import UserDashboard from './components/UserDashboard';
import ResumeHistory from './components/ResumeHistory';
import JobTracker from './components/JobTracker';
import './App.css';

function Dashboard({ user }) {
  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h1>Welcome to JobWise, {user.displayName || user.email} 🎉</h1>
      <button
        onClick={logout}
        style={{ padding: "0.5rem 1rem", fontSize: "16px", marginTop: "1rem" }}
      >
        Logout
      </button>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);

  // ✅ Persistent login
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <Router>
      <div className="App" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header />

        <main style={{ flex: 1, padding: '1rem' }}>
          <Routes>
            <Route path="/" element={user ? <Dashboard user={user} /> : <Features />} />
            <Route path="/login" element={user ? <Dashboard user={user} /> : <Login />} />
            <Route path="/register" element={user ? <Dashboard user={user} /> : <Register />} />
            <Route path="/resume-builder" element={user ? <ResumeBuilder /> : <Login />} />
            <Route path="/job-matcher" element={user ? <JobMatcher /> : <Login />} />
            <Route path="/admin" element={user ? <AdminPanel /> : <Login />} />
            <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Login />} />
            <Route path="/resume-history" element={user ? <ResumeHistory /> : <Login />} />
            <Route path="/job-tracker" element={user ? <JobTracker /> : <Login />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;