const prima = require ("../config/prisma.config");
exports.findLastImage = roomTypeId => {
return prima.room_type_images.findFirst({
    where: {room_type_id: roomTypeId},
    orderBy: {display_order: "desc"},

});
};
exports.createMany = roomTypeImages => {
    return prima.room_type_images.createMany ({
        data : roomTypeImages,
    });
};

exports.findByRoomTypeIdOrderByDisplay = roomTypeId => {
    return prima.room_type_images.findMany ({
        where: {room_type_id: roomTypeId},
        orderBy: {display_order: "asc"},
    });
};