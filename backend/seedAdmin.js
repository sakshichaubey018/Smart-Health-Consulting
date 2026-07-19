/**
 * seedAdmin.js — Run ONCE to create the first admin account.
 * Usage:  node seedAdmin.js
 *
 * After running, you can log into the Dashboard at:
 *   Email   : admin@zeecare.com
 *   Password: Admin@123456
 */

import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { config } from "dotenv";

config({ path: "./config.env" });

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/hospital";

// ── Minimal inline schema so we don't import the full model tree ──────────────
const userSchema = new mongoose.Schema({
  firstName:  String,
  lastName:   String,
  email:      { type: String, unique: true },
  phone:      String,
  nic:        String,
  dob:        Date,
  gender:     String,
  password:   String,
  role:       String,
});

const User = mongoose.models.User || mongoose.model("User", userSchema);

// ── Seed data — change these before running if you like ──────────────────────
const ADMIN = {
  firstName: "ZeeCare",
  lastName:  "Admin",
  email:     "admin@zeecare.com",
  phone:     "9999999999",
  nic:       "1234567890123",
  dob:       new Date("1990-01-01"),
  gender:    "Male",
  password:  "Admin@123456",
  role:      "Admin",
};

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅  Connected to MongoDB:", MONGO_URI);

    // Check if admin already exists
    const existing = await User.findOne({ email: ADMIN.email });
    if (existing) {
      console.log("⚠️   Admin already exists with email:", ADMIN.email);
      console.log("     Use the credentials below to log in:");
      console.log("     Email   :", ADMIN.email);
      console.log("     Password: Admin@123456");
      await mongoose.disconnect();
      return;
    }

    // Hash the password
    const hashed = await bcrypt.hash(ADMIN.password, 10);

    await User.create({ ...ADMIN, password: hashed });

    console.log("\n🎉  Admin account created successfully!\n");
    console.log("  ┌─────────────────────────────────────────┐");
    console.log("  │  Dashboard URL : http://localhost:5174   │");
    console.log("  │  Email         : admin@zeecare.com       │");
    console.log("  │  Password      : Admin@123456            │");
    console.log("  └─────────────────────────────────────────┘\n");
  } catch (err) {
    console.error("❌  Seed failed:", err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();
