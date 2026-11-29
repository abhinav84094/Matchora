import express from "express";
import {
  getStudyResources,
  generateRoadmap,
  getMyRoadmaps,
  getRoadmapById,
} from "../controllers/studyController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import { requirePro } from "../middleware/requirePro.js";

const router = express.Router();

// GET /api/study/resources
// Pro users only
router.get("/resources", authMiddleware, requirePro, getStudyResources);

// POST /api/study/roadmaps
// Free and Pro users with remaining quota
router.post("/roadmaps", authMiddleware, generateRoadmap);

router.get("/roadmaps", authMiddleware, getMyRoadmaps);

router.get("/roadmaps/:id", authMiddleware, getRoadmapById);

export default router;