const BookingModel = require("../../models/booking.model");
const RoomModel = require("../../models/room.model");
const UserModel = require("../../models/user.model");
const BookingServiceModel = require("../../models/bookingService.model");

exports.getAllBookings = async (req, res) => {
  try {
    const { status } = req.query;
    
    const bookings = await BookingModel.findAllWithDetails(status);

    return res.status(200).json({
      statusCode: 200,
      message: "Lấy danh sách booking thành công",
      data: bookings,
    });
  } catch (error) {
    console.error("Lỗi khi lấy bookings:", error);
    return res.status(500).json({
      statusCode: 500,
      message: "Lỗi hệ thống",
      data: null,
    });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const booking = await BookingModel.findByIdWithDetails(id);
    
    if (!booking) {
      return res.status(404).json({
        statusCode: 404,
        message: "Không tìm thấy booking",
        data: null,
      });
    }

    return res.status(200).json({
      statusCode: 200,
      message: "Lấy thông tin booking thành công",
      data: booking,
    });
  } catch (error) {
    console.error("Lỗi khi lấy booking:", error);
    return res.status(500).json({
      statusCode: 500,
      message: "Lỗi hệ thống",
      data: null,
    });
  }
};

exports.updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { booking_status } = req.body;

    if (!['pending', 'confirmed', 'checked_in', 'checked_out', 'cancelled'].includes(booking_status)) {
      return res.status(400).json({
        statusCode: 400,
        message: "Trạng thái không hợp lệ",
        data: null,
      });
    }

    const updated = await BookingModel.updateStatus(id, booking_status);

    return res.status(200).json({
      statusCode: 200,
      message: "Cập nhật trạng thái thành công",
      data: updated,
    });
  } catch (error) {
    console.error("Lỗi khi cập nhật trạng thái:", error);
    return res.status(500).json({
      statusCode: 500,
      message: "Lỗi hệ thống",
      data: null,
    });
  }
};

exports.getBookingStats = async (req, res) => {
  try {
    const stats = await BookingModel.getStats();

    return res.status(200).json({
      statusCode: 200,
      message: "Lấy thống kê thành công",
      data: stats,
    });
  } catch (error) {
    console.error("Lỗi khi lấy stats:", error);
    return res.status(500).json({
      statusCode: 500,
      message: "Lỗi hệ thống",
      data: null,
    });
  }
};
