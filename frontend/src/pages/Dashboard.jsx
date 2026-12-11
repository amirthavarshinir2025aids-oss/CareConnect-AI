
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <h2>CareConnect AI</h2>

        <nav>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/appointments">Book Appointment</Link>
          <Link to="/my-appointments">My Appointments</Link>
          <Link to="/assistant">AI Assistant</Link>
          <button onClick={handleLogout}>Logout</button>
        </nav>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>Patient Dashboard</h1>
            <p>Welcome to CareConnect AI!</p>
          </div>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </header>

        <section className="welcome-card">
          <h2>Hello, {user?.name || "Patient"}!</h2>

          <p>
            Manage your hospital services and get assistance
            through CareConnect AI.
          </p>
        </section>

        <section className="dashboard-services">
          <h2>Our Services</h2>

          <div className="service-grid">

            <div className="dashboard-card">
              <h3>Book Appointment</h3>
              <p>Schedule your hospital appointments easily.</p>
              <button onClick={() => navigate("/appointments")}>
                Book Now
              </button>
            </div>

            <div className="dashboard-card">
              <h3>Hospital Information</h3>
              <p>Get information about hospital services.</p>
              <button
                onClick={() => alert("Hospital information coming soon!")}
              >
                View Details
              </button>
            </div>

            <div className="dashboard-card">
              <h3>AI Assistant</h3>
              <p>Ask questions about hospital services and support.</p>
              <button onClick={() => navigate("/assistant")}>
                Chat Now
              </button>
            </div>

            <div className="dashboard-card">
              <h3>My Appointments</h3>
              <p>View and manage your appointments.</p>
              <button onClick={() => navigate("/my-appointments")}>
                View Appointments
              </button>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
