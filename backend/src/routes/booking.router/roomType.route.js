const express = require("express");
const router = express.Router();
const RoomTypeController = require("../../controllers/booking.controller/roomType.controller");
const { verifyToken } = require("../../middlewares/authMiddleware");
const {
  uploadMultiple,
  handleUploadError,
  deleteFile,
} = require("../../middlewares/multer.middleware"); 
router.get("/", RoomTypeController.seach);
router.get("/:id", RoomTypeController.getById);
router.post("/:roomTypeId/images",
    verifyToken,
uploadMultiple,
  handleUploadError,
  RoomTypeController.uploadImages
);
module.exports = router;
    
