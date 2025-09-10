const RoomModel = require("../../models/admin.model/rooms.models");
const prisma = require("../../config/prisma.config");
const { skip } = require("@prisma/client/runtime/library");

exports.createRoom = async (req,res ) => {
try {
    const { room_number, room_type_id, floor, status } = req.body;
    if (!room_number || typeof room_number !== "string" )  return res.status(400).json({statusCode: 400, message : "Số phòng không hợp lệ"});
    const exstedRoom = await prisma.rooms.findFirst({where: {room_number}});
    if(exstedRoom ) return res.status(400).json({statusCode: 400, message : "Số phòng đã tồn tại "});
    if (!room_type_id || isNaN(room_type_id)) return res.status(400).json({statusCode: 400, message : "Loại phòng không hợp lệ"}); 
    const exsitedRoomType = await prisma.room_types.findUnique ({
        where : {room_type_id: Number(room_type_id)},
    });
    if(!exsitedRoomType) return res.status(400).json({statusCode: 400, message : "Loại phòng không tồn tại"});
    if (!floor || floor < 0 || isNaN(floor)) return res.status(400).json({statusCode: 400, message : "Số tầng không hợp lệ"});
const newRoom = await RoomModel.create({
    room_number,
    room_type_id: Number(room_type_id),
    floor: Number(floor),
    status: status || "available",
    is_active: true,
});
return res.status(201).json({
    statusCode: 200,
    message: "Thêm phòng thành công  ",
    data : newRoom,
})
} catch (error) {
    return res.status(500).json({
        statusCode: 500,
        message: error.message|| "Lỗi sever",
    });
}
};

exports.getAllRoom = async (req,res) => {
try{
    const {skip = 0, limit = 10, seach = " "}= req.query;
    const {rooms, total} = await RoomModel.findAll(skip,limit,seach);
    return res.status(200).json({
        statusCode: 200,
        message: "Lấy danh sách phòng thành công",
        data: {rooms,total},
    });
}catch{error} {
    return res.status(500).json({
      statusCode: 500,
      message: error.message || "Lỗi server",
    });
  
}
};

exports.getRoomsById = async (req, res)=> {
 try{
    const id = Number (req.params.id);
    if (!Number.isInteger(id) || id < 0 )  return res.status(400).json({ statusCode: 400, message: "ID không hợp lệ" });
    const room = await RoomModel.findById (id);
    if (!room)  return res.status(400).json({ statusCode: 400, message: "Không tìm thấy id " });
    return res.status(200).json({
        statusCode: 200,
        message: "Lấy chi tiết phòng thành công",
        data: room,
    }); 
 }catch{error} {
    return res.status(500).json({
      statusCode: 500,
      message: error.message || "Lỗi server",
    });
  
}
};
exports.getRoomsByName  = async (req, res)=> {
 try{
    const  {number}= req.params;
    if (!number || typeof number !== "string" )  return res.status(400).json({ statusCode: 400, message: "Số phòng  không hợp lệ" });
    const room = await RoomModel.findByNumber (number);
    if (!room)  return res.status(400).json({ statusCode: 400, message: "Không tìm thấy số phòng " });
    return res.status(200).json({
        statusCode: 200,
        message: "Lấy chi tiết phòng thành công",
        data: room,
    }); 
 }catch{error} {
    return res.status(500).json({
      statusCode: 500,
      message: error.message || "Lỗi server",
    });
  
}
};
exports.updateRoom = async (req, res) => {
try{
    const room_id = Number (req.params.id);
    if (!Number.isInteger(room_id) || room_id < 0 )  return res.status(400).json({ statusCode: 400, message: "ID không hợp lệ" });
const current  = await RoomModel.findByIdBookings (id);
    if (!current)  return res.status(400).json({ statusCode: 400, message: "Không tìm thấy id " });
    const {
        room_number,
        room_type_id,
        floor,
        status,
        is_active,
    }= req.body;
    const updateDta = {};
    if (room_number && room_number !== current.room_number){
        const existed = await RoomModel.findByIdBookings(room_number);
        if (existed) return res.status(400).json({ statusCode: 400, message: "Số phòng đã tồn tại " });
        updateDta.room_number = room_number;
    }
    if (room_type_id && room_type_id !== current.room_type_id ) {
        let hasActiveBooking = false;
        for (const b of current.bookings) {
            if (b.booking_status === "confirmed" || b.booking_status === "occupied") {
                hasActiveBooking = true;
                break;
            }
        }
        if (hasActiveBooking && status == "available") return res.status(400).json({ statusCode: 400, message: "Phòng đã được đặt không thể chuyển trạng thái  " });
        updateDta.status = status;
    }
    if (typeof is_active !== "undefined") updateDta.is_active = Boolean(is_active);
    const updated = await RoomModel.update(room_id,updateDta);
    return res.status(200).json({
        statusCode: 200,
        message: "cập nhật phòng thành công",
        data: updated,
    }); 
 }catch(error) {
    return res.status(500).json({
      statusCode: 500,
      message: error.message || "Lỗi server",
    });
}
};
exports.deactivateRoom = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ statusCode: 400, message: "ID phòng không hợp lệ" });
    }

    const updated = await RoomModel.deactivate(id);
    if (!updated) {
      return res.status(404).json({ statusCode: 404, message: "Không tìm thấy phòng" });
    }

    return res.status(200).json({
      statusCode: 200,
      message: "Khóa phòng thành công",
      data: updated,
    });
  } catch (error) {
    return res.status(500).json({ statusCode: 500, message: error.message || "Lỗi server" });
  }
};

exports.deleteRoom = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ statusCode: 400, message: "ID phòng không hợp lệ" });
    }

    const deleted = await RoomModel.delete(id);
    if (!deleted) {
      return res.status(404).json({ statusCode: 404, message: "Không tìm thấy phòng" });
    }

    return res.status(200).json({
      statusCode: 200,
      message: "Xóa phòng thành công",
      data: deleted,
    });
  } catch (error) {
    if (error.message.includes("booking")) {
      return res.status(400).json({ statusCode: 400, message: error.message });
    }
    return res.status(500).json({ statusCode: 500, message: error.message || "Lỗi server" });
  }
};