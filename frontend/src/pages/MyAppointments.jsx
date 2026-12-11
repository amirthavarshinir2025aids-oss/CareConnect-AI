
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./MyAppointments.css";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/appointments/my",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAppointments(response.data.appointments);
    } catch (error) {
      console.error("Error fetching appointments:", error);
      alert(
        error.response?.data?.message ||
        "Unable to load appointments."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const cancelAppointment = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await axios.patch(
        `http://localhost:5000/api/appointments/${id}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);
      fetchAppointments();
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to cancel appointment."
      );
    }
  };

  return (
    <div className="my-appointments-container">
      <div className="my-appointments-header">
        <h1>My Appointments</h1>
        <Link to="/appointments">Book New Appointment</Link>
      </div>

      {loading ? (
        <p>Loading appointments...</p>
      ) : appointments.length === 0 ? (
        <div className="empty-appointments">
          <h2>No Appointments Yet</h2>
          <p>You haven't booked any appointments.</p>
          <Link to="/appointments">Book an Appointment</Link>
        </div>
      ) : (
        <div className="appointment-list">
          {appointments.map((appointment) => (
            <div className="appointment-item" key={appointment._id}>
              <h3>{appointment.department}</h3>
              <p><strong>Doctor:</strong> {appointment.doctorName}</p>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(appointment.appointmentDate).toLocaleDateString()}
              </p>
              <p><strong>Time:</strong> {appointment.appointmentTime}</p>
              <p><strong>Reason:</strong> {appointment.reason}</p>
              <p><strong>Status:</strong> {appointment.status}</p>

              {appointment.status !== "Cancelled" &&
                appointment.status !== "Completed" && (
                  <button onClick={() => cancelAppointment(appointment._id)}>
                    Cancel Appointment
                  </button>
                )}
            </div>
          ))}
        </div>
      )}

      <Link className="back-dashboard" to="/dashboard">
        Back to Dashboard
      </Link>
    </div>
  );
}

export default MyAppointments;
