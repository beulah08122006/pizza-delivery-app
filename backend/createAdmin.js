const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");

    const hashedPassword = await bcrypt.hash("Admin@123", 10);

    const admin = await User.findOneAndUpdate(
      { email: "beulah@gmail.com" },
      {
        name: "Beulah",
        email: "beulah@gmail.com",
        password: hashedPassword,
        role: "admin"
      },
      { upsert: true, new: true }
    );

    console.log("Admin created/updated:", admin);
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
