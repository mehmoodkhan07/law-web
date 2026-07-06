/**
 * VANGUARD & ASSOCIATES — DATABASE SEED SCRIPT
 * Creates a default SuperAdmin account for the control panel.
 * 
 * Usage:
 *   node seed-admin.js
 */

const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// 1. Simple helper to parse .env file
function parseEnv() {
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) {
    console.log("⚠️  No .env file found, using fallback MongoDB URI.");
    return {
      MONGODB_URI: "mongodb://localhost:27017/law-firm"
    };
  }
  
  const envContent = fs.readFileSync(envPath, "utf-8");
  const config = {};
  envContent.split("\n").forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;
    const parts = trimmed.split("=");
    if (parts.length >= 2) {
      const key = parts[0].trim();
      const value = parts.slice(1).join("=").trim().replace(/^['"]|['"]$/g, "");
      config[key] = value;
    }
  });
  return config;
}

const env = parseEnv();
const MONGODB_URI = env.MONGODB_URI || "mongodb://localhost:27017/law-firm";

// 2. Define schema dynamically (to avoid ES modules import issues)
const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, required: true, default: "Client" },
    phone: { type: String },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);

async function seed() {
  console.log(`📡 Connecting to MongoDB at: ${MONGODB_URI}...`);
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Database connection established.");

    const adminEmail = "admin@vanguard-law.com";
    const defaultPassword = "admin-secure-pass-2026";
    
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminEmail });
    
    if (existingAdmin) {
      console.log(`ℹ️  Admin user already exists with email: ${adminEmail}`);
      console.log("🔑 If you forgot your password, this script will now reset it to the default value.");
      
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(defaultPassword, salt);
      
      existingAdmin.passwordHash = passwordHash;
      existingAdmin.role = "SuperAdmin";
      await existingAdmin.save();
      
      console.log("✅ Admin password reset successfully.");
    } else {
      console.log("Creating new SuperAdmin account...");
      
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(defaultPassword, salt);
      
      await User.create({
        name: "Alexander Vance Sr.",
        email: adminEmail,
        passwordHash: passwordHash,
        role: "SuperAdmin",
        phone: "+1 (212) 555-0198"
      });
      
      console.log("✅ Admin account created successfully!");
    }

    console.log("\n=============================================");
    console.log("  VANGUARD & ASSOCIATES CREDENTIALS");
    console.log("=============================================");
    console.log(`  Email:    ${adminEmail}`);
    console.log(`  Password: ${defaultPassword}`);
    console.log(`  Role:     SuperAdmin`);
    console.log("=============================================\n");

  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    console.log("\n💡 Make sure your MongoDB service is running (e.g. `docker start vanguard-mongo` or local service).");
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Database disconnected.");
  }
}

seed();
