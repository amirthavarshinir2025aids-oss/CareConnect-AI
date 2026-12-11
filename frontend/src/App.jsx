
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import "./App.css";

// Page imports
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Assistant from "./pages/Assistant.jsx";
import Appointments from "./pages/Appointments.jsx";
import MyAppointments from "./pages/MyAppointments.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

// Home Page
function Home() {
  return (
    <div>
      <nav className="navbar">
        <h2>CareConnect AI</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <Link to="/login" className="login-btn">
            Login
          </Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Your Health, Our Priority</h1>

          <p>
            Welcome to CareConnect AI. Get hospital support,
            manage appointments and connect with our AI assistant.
          </p>

          <Link to="/register">
            <button>Get Started</button>
          </Link>
        </div>
      </section>

      <section className="services" id="services">
        <h2>Our Services</h2>

        <div className="service-cards">
          <div className="service-card">
            <h3>Appointments</h3>
            <p>Book your hospital appointments easily.</p>
          </div>

          <div className="service-card">
            <h3>AI Assistant</h3>
            <p>Get help with hospital-related questions.</p>
          </div>

          <div className="service-card">
            <h3>Patient Support</h3>
            <p>Access hospital information and services.</p>
          </div>
        </div>
      </section>

      <footer id="about">
        <p>© 2026 CareConnect AI. All rights reserved.</p>
      </footer>
    </div>
  );
}

// Main Application
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Patient Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* AI Assistant */}
        <Route path="/assistant" element={<Assistant />} />

        {/* Appointments */}
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/my-appointments" element={<MyAppointments />} />

        {/* Admin Dashboard */}
        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
