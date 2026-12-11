
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  const fetchAppointments = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/appointments/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAppointments(response.data.appointments);
    } catch (error) {
      console.error("Admin error:", error);
      alert(
        error.response?.data?.message ||
        "Unable to load appointments. Check admin access."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token || user?.role !== "admin") {
      alert("Admin access required.");
      navigate("/login");
      return;
    }

    fetchAppointments();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div style={{
      minHeight: "100vh",
      padding: "30px",
      background: "#f1f6fa",
      fontFamily: "Arial"
    }}>
      <header style={{
        background: "#123b5d",
        color: "white",
        padding: "22px",
        borderRadius: "12px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px"
      }}>
        <div>
          <h1>CareConnect AI - Admin</h1>
          <p>Hospital Appointment Management</p>
        </div>
        <button onClick={handleLogout} style={{
          padding: "11px 20px",
          background: "#e85d5d",
          color: "white",
          border: "none",
          borderRadius: "7px",
          cursor: "pointer"
        }}>
          Logout
        </button>
      </header>

      <section style={{
        background: "white",
        padding: "25px",
        marginTop: "25px",
        borderRadius: "12px"
      }}>
        <h2 style={{ color: "#123b5d" }}>Appointment Overview</h2>

        <div style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "20px"
        }}>
          {[
            ["Total", appointments.length],
            ["Pending", appointments.filter(a => a.status === "Pending").length],
            ["Approved", appointments.filter(a => a.status === "Approved").length],
            ["Cancelled", appointments.filter(a => a.status === "Cancelled").length]
          ].map(([label, count]) => (
            <div key={label} style={{
              flex: "1",
              minWidth: "130px",
              padding: "20px",
              background: "#e8f4fa",
              borderRadius: "10px"
            }}>
              <h3 style={{ color: "#176b87" }}>{label}</h3>
              <h2>{count}</h2>
            </div>
          ))}
        </div>
      </section>

      <section style={{
        marginTop: "30px",
        background: "white",
        padding: "25px",
        borderRadius: "12px",
        overflowX: "auto"
      }}>
        <h2 style={{ color: "#123b5d", marginBottom: "20px" }}>
          Patient Appointments
        </h2>

        {loading ? (
          <p>Loading appointments...</p>
        ) : appointments.length === 0 ? (
          <p>No appointments available.</p>
        ) : (
          <table style={{
            width: "100%",
            borderCollapse: "collapse",
            minWidth: "650px"
          }}>
            <thead>
              <tr style={{ background: "#e8f4fa", textAlign: "left" }}>
                {["Patient", "Department", "Doctor", "Date", "Time", "Status"].map(item => (
                  <th key={item} style={{ padding: "13px" }}>{item}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {appointments.map(appointment => (
                <tr key={appointment._id}>
                  <td style={{ padding: "13px", borderBottom: "1px solid #eee" }}>
                    {appointment.patient?.name || "Unknown"}
                  </td>
                  <td style={{ padding: "13px", borderBottom: "1px solid #eee" }}>
                    {appointment.department}
                  </td>
                  <td style={{ padding: "13px", borderBottom: "1px solid #eee" }}>
                    {appointment.doctorName}
                  </td>
                  <td style={{ padding: "13px", borderBottom: "1px solid #eee" }}>
                    {new Date(appointment.appointmentDate).toLocaleDateString()}
                  </td>
                  <td style={{ padding: "13px", borderBottom: "1px solid #eee" }}>
                    {appointment.appointmentTime}
                  </td>
                  <td style={{ padding: "13px", borderBottom: "1px solid #eee" }}>
                    {appointment.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <Link to="/dashboard" style={{
        display: "inline-block",
        marginTop: "25px",
        color: "#176b87",
        textDecoration: "none"
      }}>
        Back to Dashboard
      </Link>
    </div>
  );
}

export default AdminDashboard;
