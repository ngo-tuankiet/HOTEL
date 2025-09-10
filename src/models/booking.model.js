const prisma = require("../config/prisma.config");

exports.countByUserId = async (userId) => {
  return await prisma.bookings.count({
    where: { user_id: userId },
  });
};
exports.create = async (data ) => {
  return await prisma.bookings.create({data});
};

exports.deleteByIdIn = async(ids) => {
  return await prisma.bookings.deleteMany({
    where : {booking_id:{ in: ids } },
  });
};
exports.findCheckDateByRoomId = async ( room_id) => {
  return await prisma.bookings.findMany ({
    where :{
      room_id,
      booking_status: {in :["pending", "confirmed"]},
    },
    select: {
      check_in_date: true,
      check_out_date: true,

    },
  });
};
exports.updateCancelByOrderIds = orderIds => {
  return prisma.bookings.updateMany({
    where: {
      order_id: {
        in: orderIds,
      },
    },
    data: {
      booking_status: "cancelled",
      updated_at: new Date(),
    },
  });
};