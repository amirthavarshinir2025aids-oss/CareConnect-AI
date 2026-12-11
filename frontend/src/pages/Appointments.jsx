
import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Appointments.css";

function Appointments() {
  const [formData, setFormData] = useState({
    department: "",
    doctorName: "",
    appointmentDate: "",
    appointmentTime: "",
    reason: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login before booking an appointment.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/appointments",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

      setFormData({
        department: "",
        doctorName: "",
        appointmentDate: "",
        appointmentTime: "",
        reason: "",
      });
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to book appointment. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="appointment-container">
      <div className="appointment-card">
        <h1>Book an Appointment</h1>
        <p>Schedule your hospital visit with CareConnect AI.</p>

        <form onSubmit={handleSubmit}>
          <label>Department</label>
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Select Department</option>
            <option value="Cardiology">Cardiology</option>
            <option value="Neurology">Neurology</option>
            <option value="Orthopedics">Orthopedics</option>
            <option value="Dermatology">Dermatology</option>
            <option value="General Medicine">General Medicine</option>
            <option value="Pediatrics">Pediatrics</option>
          </select>

          <label>Doctor Name</label>
          <input
            type="text"
            name="doctorName"
            placeholder="Enter doctor name"
            value={formData.doctorName}
            onChange={handleChange}
            required
          />

          <label>Appointment Date</label>
          <input
            type="date"
            name="appointmentDate"
            min={new Date().toISOString().split("T")[0]}
            value={formData.appointmentDate}
            onChange={handleChange}
            required
          />

          <label>Appointment Time</label>
          <input
            type="time"
            name="appointmentTime"
            value={formData.appointmentTime}
            onChange={handleChange}
            required
          />

          <label>Reason for Appointment</label>
          <textarea
            name="reason"
            placeholder="Enter appointment reason"
            value={formData.reason}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Booking..." : "Book Appointment"}
          </button>
        </form>

        <Link to="/my-appointments">View My Appointments</Link>
        <br />
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>
    </div>
  );
}

export default Appointments;
