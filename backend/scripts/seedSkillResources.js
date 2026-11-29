import dotenv from "dotenv";
import mongoose from "mongoose";
import DBconnection from "../db/mongodb.js";
import { seedSkillResources } from "../services/seedService.js";

dotenv.config();

try {
  await DBconnection();
  await seedSkillResources();
} catch (error) {
  console.error("Skill resource seeding failed:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}