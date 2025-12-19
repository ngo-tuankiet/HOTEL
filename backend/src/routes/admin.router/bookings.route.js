const express = require("express");
const router = express.Router();
const bookingsController = require("../../controllers/admin.controller/bookings.controller");
// const { verifyToken, authorizeRoles } = require("../../middlewares/authMiddleware");

// Apply authentication middleware to all routes
// router.use(verifyToken);
// router.use(authorizeRoles(["admin"]));

// GET /api/admin/bookings - Get all bookings (with optional status filter)
router.get("/", bookingsController.getAllBookings);

// GET /api/admin/bookings/stats - Get booking statistics
router.get("/stats", bookingsController.getBookingStats);

// GET /api/admin/bookings/:id - Get booking by ID
router.get("/:id", bookingsController.getBookingById);

// PATCH /api/admin/bookings/:id/status - Update booking status
router.patch("/:id/status", bookingsController.updateBookingStatus);

// PATCH /api/admin/bookings/:id/payment-status - Update payment status
router.patch("/:id/payment-status", bookingsController.updatePaymentStatus);

module.exports = router;
