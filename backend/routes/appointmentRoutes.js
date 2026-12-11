
const express = require("express");

const {
  bookAppointment,
  getMyAppointments,
  cancelAppointment,
  getAllAppointments,
} = require("../controllers/appointmentController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// Patient routes
router.post("/", protect, bookAppointment);
router.get("/my", protect, getMyAppointments);
router.patch("/:id/cancel", protect, cancelAppointment);

// Admin route
router.get("/all", protect, adminOnly, getAllAppointments);

module.exports = router;
