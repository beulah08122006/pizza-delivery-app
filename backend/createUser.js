require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User"); // make sure this path is correct

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected ✅"))
  .catch(err => console.log(err));

async function createTestUser() {
  const email = "test@example.com";

  // Check if user already exists
  const exists = await User.findOne({ email });
  if (exists) {
    console.log("User already exists ✅");
    mongoose.connection.close();
    return;
  }

  const hashedPassword = await bcrypt.hash("1234", 10);

  const user = new User({
    name: "Test User",
    email,
    password: hashedPassword,
    role: "user"
  });

  await user.save();
  console.log("Test user created ✅");
  mongoose.connection.close();
}

createTestUser();
