const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Admin = require("./models/Admin");

async function createAdmin() {
  await mongoose.connect(process.env.MONGO_URI);

  const email = "admin@gmail.com";
  const plainPassword = "Admin1234";

  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  await Admin.deleteMany({}); // remove old admins

  const admin = await Admin.create({
    email,
    password: hashedPassword
  });

  console.log("Admin created:", admin);
  process.exit();
}

createAdmin();
