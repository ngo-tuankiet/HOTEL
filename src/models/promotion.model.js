  const prisma = require("../config/prisma.config");

  exports.findPromotionRoomTypeId = roomTypeId => {
    return prisma.$queryRaw`
      SELECT p.discount_value, pt.promotion_type_id, pt.type_name
      FROM room_promotions rp
            JOIN room_types rt ON rp.room_type_id = rt.room_type_id
            JOIN promotions p ON rp.promotion_id = p.promotion_id
            JOIN promotion_types pt ON p.promotion_type_id = pt.promotion_type_id
        AND rt.room_type_id = ${roomTypeId}
        AND p.is_active = TRUE
        AND p.start_date <= NOW()
        AND p.end_date >= NOW()
    `;
  };

  exports.findPromotionByUser = userId => {
    return prisma.$queryRaw`
    SELECT p.discount_value, pt.promotion_type_id, pt.type_name
    From user_promotions up 
          join promotions p on up.promotion_id = p.promotion_id
          join promotion_types pt on p.promotion_type_id = pt.promotion_type_id
    where up.user_id = ${userId}
        AND p.is_active = TRUE
          AND p.start_date <= NOW()
          AND p.end_date >= NOW()
    `;
  };
  exports.findUserPromotionWithCondition = (userId) => {
  return prisma.$queryRaw`
    SELECT  
      p.discount_value, 
      pt.promotion_type_id, 
      pt.type_name, 
      uc.condition_id, 
      uc.condition_name, 
      uc.min_bookings,
      uc.min_total_spent,
      uc.user_type
    FROM user_promotions up
    JOIN promotions p ON up.promotion_id = p.promotion_id
    JOIN promotion_types pt ON p.promotion_type_id = pt.promotion_type_id
    LEFT JOIN user_conditions uc ON up.condition_id = uc.condition_id
    WHERE up.user_id = ${userId}
      AND p.is_active = TRUE
      AND p.start_date <= NOW()
      AND p.end_date >= NOW()
  `;
};

  exports.findById = async (promotion_id) => {
  const result = await prisma.$queryRaw`
    SELECT 
      p.*, 
      pt.promotion_type_id, pt.type_name, pt.description
    FROM promotions p
    JOIN promotion_types pt ON p.promotion_type_id = pt.promotion_type_id
    WHERE p.promotion_id = ${promotion_id}
    LIMIT 1
  `;
  return result?.[0] || null; // ⚠️ luôn trả về 1 object hoặc null
};
exports.findAvailablePromotions = async (room_type_id, user_id = null ) => {
  return await prisma.$queryRaw `
  SELECT p.promotion_id,
      p.discount_value,
      pt.type_name,
      pt.promotion_type_id,
      p.start_date,
      p.end_date,
      p.is_active,
      'public' as scope
  FROM room_promotions rp join promotions p On rp.promotion_id = p.promotion_id
  JOIN promotion_types pt On p.promotion_type_id = pt.promotion_type_id
  where rp.room_type_id= ${room_type_id}
  AND p.is_active = TRUE 
  AND p.start_date <= NOW()
  AND p.end_date >= NOw()
  `;
};