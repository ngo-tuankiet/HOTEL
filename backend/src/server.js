const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();
const dotenv = require("dotenv");
const prisma = require('./config/prisma.config');
const roomType = require('./routes/booking.router/roomType.route');
const authRoutes = require("./routes/authRoutes");
const booking2Routes = require("./routes/booking.router/booking.route");
const Ausers = require("./routes/admin.router/users.route");
const Aroom_types = require("./routes/admin.router/room_types.route");
const Abookings = require("./routes/admin.router/bookings.route");
const Aservices = require("./routes/admin.router/services.route");
const Areports = require("./routes/admin.router/reports.route");
app.use(express.json());
app.use(cors({
  origin: ['http://localhost:3001', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.urlencoded({ extended: true }));
app.use("/api/uploads", express.static(path.join(__dirname, "../uploads")));
dotenv.config();
const PORT = process.env.PORT || 3000;


app.use("/api/room-types", roomType);
app.use("/api/auth", authRoutes);
app.use("/api/bookings2", booking2Routes);
app.use("/api/admin/users",Ausers);
app.use("/api/admin/room-types",Aroom_types);
app.use("/api/admin/bookings",Abookings);
app.use("/api/admin/services",Aservices);
app.use("/api/admin/reports",Areports);


const startServer = async () => {
  try {
    await prisma.$connect();
    console.log("Kết nối database thành công");

    app.listen(PORT, () => {
      console.log(`Server đang chạy trên cổng ${PORT}`);
    });
  } catch (error) {
    console.error(" Khởi động server thất bại: ", error);
    process.exit(1);
  }
};

startServer().then(() => {});
