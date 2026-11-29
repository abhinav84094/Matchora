import Resume from "../models/Resume.js";
import SkillResource from "../models/SkillResource.js";
// import { getGeminiResources } from "../services/geminiService.js";

import User from "../models/User.js";
import Roadmap from "../models/Roadmap.js";
import { generateCareerRoadmap } from "../services/careerRoadmapService.js";
import { SKILL_ALIASES } from "../utils/skillAliases.js";




export const getStudyResources = async (req, res) => {

  try {

    // Step 1 — Resume se missing skills lo
    const resume = await Resume.findOne({ user: req.user._id });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found. Please upload your resume first.",
      });
    }

    if (!resume.missingSkills || resume.missingSkills.length === 0) {
      return res.status(200).json({
        success:  true,
        message:  "No missing skills found! Your resume looks great.",
        resources: [],
      });
    }

    // Step 2 — Har missing skill ke liye resources fetch karo
    const resources = [];

    for (const skill of resume.missingSkills) {

      // Static DB mein check karo pehle
      const staticResource = await SkillResource.findOne({
        skill,
        isActive: true,
      });

      if (staticResource) {
        // Static DB mein mila 
        resources.push({
          skill,
          description: staticResource.description,
          resources:   staticResource.resources,
          source:      "static",
        });

      } 
      else{
        console.log(`We will update soon for ${skill}`);
      }
    //   else {
    //     // Static DB mein nahi mila → Gemini se fetch karo
    //     try {
    //       const geminiResources = await getGeminiResources(skill);
    //       resources.push({
    //         skill,
    //         description: geminiResources.description,
    //         resources:   geminiResources.resources,
    //         source:      "ai",
    //       });
    //     } catch {
    //       // Gemini bhi fail hua → skip karo
    //       console.log(`No resources found for: ${skill}`);
    //     }
    //   }
    }



    return res.status(200).json({
      success:       true,
      missingSkills: resume.missingSkills,
      resources,
    });

  } catch (err) {

    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch study resources.",
    });

  }

};


export const generateRoadmap = async (req, res) => {
  let quotaConsumed = false;

  try {
    const targetRole =
      typeof req.body.targetRole === "string"
        ? req.body.targetRole.trim()
        : "";

    if (targetRole.length < 2 || targetRole.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid target role.",
      });
    }

    const userId = req.user._id;

    // Older user documents may not have this field yet.
    await User.updateOne(
      {
        _id: userId,
        $or: [
          { roadmapQuotaRemaining: { $exists: false } },
          { roadmapQuotaRemaining: null },
        ],
      },
      {
        $set: { roadmapQuotaRemaining: 3 },
      }
    );

    const user = await User.findById(userId).select("roadmapQuotaRemaining");

    if (!user || user.roadmapQuotaRemaining < 1) {
      return res.status(403).json({
        success: false,
        code: "ROADMAP_QUOTA_EXHAUSTED",
        message: "Your roadmap quota is exhausted. Upgrade to Premium to get more generations.",
      });
    }

    const resume = await Resume.findOne({ user: userId });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found. Please upload your resume first.",
      });
    }

    // Generate first. If AI fails, quota is untouched.
    const generatedRoadmap = await generateCareerRoadmap({
      resume,
      targetRole,
    });

    // Attach verified learning materials from SkillResource collection.
    const normalizeSkill = (value) =>
      String(value).toLowerCase().replace(/[^a-z0-9]/g, "");

    const aliasToCanonical = new Map();

    for (const [canonical, aliases] of Object.entries(SKILL_ALIASES)) {
      aliasToCanonical.set(normalizeSkill(canonical), canonical);

      for (const alias of aliases) {
        aliasToCanonical.set(normalizeSkill(alias), canonical);
      }
    }

    const canonicalizeSkill = (skill) =>
      aliasToCanonical.get(normalizeSkill(skill)) || null;

    const resourceSkills = [
      ...new Set(
        generatedRoadmap.phases.flatMap((phase) =>
          phase.tasks.flatMap((task) =>
            (Array.isArray(task.relatedSkills) ? task.relatedSkills : [])
              .map(canonicalizeSkill)
              .filter(Boolean)
          )
        )
      ),
    ];

    const skillResources = await SkillResource.find({
      skill: { $in: resourceSkills },
      isActive: true,
    }).lean();

    const resourceMap = new Map(
      skillResources.map((resource) => [resource.skill, resource])
    );

    generatedRoadmap.phases.forEach((phase) => {
      phase.tasks.forEach((task) => {
        const matchedResources = (task.relatedSkills || [])
          .map(canonicalizeSkill)
          .filter(Boolean)
          .map((skill) => resourceMap.get(skill))
          .filter(Boolean);

        task.learningMaterials = matchedResources.flatMap((resource, resourceIndex) =>
          resource.resources.map((item, itemIndex) => ({
            id: `resource-${resourceIndex + 1}-${itemIndex + 1}`,
            type: item.type,
            title: item.title,
            url: item.url,
          }))
        );
      });
    });

    // Atomic decrement prevents simultaneous requests from overspending.
    const updatedUser = await User.findOneAndUpdate(
      {
        _id: userId,
        roadmapQuotaRemaining: { $gte: 1 },
      },
      {
        $inc: { roadmapQuotaRemaining: -1 },
      },
      {
        new: true,
      }
    );

    if (!updatedUser) {
      return res.status(403).json({
        success: false,
        code: "ROADMAP_QUOTA_EXHAUSTED",
        message: "Your roadmap quota is exhausted. Upgrade to Premium to get more generations.",
      });
    }

    quotaConsumed = true;

    generatedRoadmap.phases.forEach((phase, phaseIndex) => {
      phase.tasks.forEach((task, taskIndex) => {
        task.id = `phase-${phaseIndex + 1}-task-${taskIndex + 1}`;
      });
    });

    const roadmap = await Roadmap.create({
      user: userId,
      title: generatedRoadmap.title,
      targetRole,
      summary: generatedRoadmap.summary,
      roadmapData: generatedRoadmap,
    });

    return res.status(201).json({
      success: true,
      roadmap,
      roadmapQuotaRemaining: updatedUser.roadmapQuotaRemaining,
    });
  } catch (error) {
    console.error("Roadmap generation error:", error);

    // If generation succeeded but saving failed, refund the consumed use.
    if (quotaConsumed) {
      await User.updateOne(
        { _id: req.user._id },
        { $inc: { roadmapQuotaRemaining: 1 } }
      );
    }

    return res.status(500).json({
      success: false,
      message: "Failed to generate roadmap. Please try again.",
    });
  }
};



export const getMyRoadmaps = async (req, res) => {
  try {
    const roadmaps = await Roadmap.find({ user: req.user._id })
      .select("title targetRole summary completedItems createdAt updatedAt")
      .sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      roadmaps,
    });
  } catch (error) {
    console.error("Fetch roadmaps error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch saved roadmaps.",
    });
  }
};



export const getRoadmapById = async (req, res) => {
  try {
    const roadmap = await Roadmap.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!roadmap) {
      return res.status(404).json({
        success: false,
        message: "Roadmap not found.",
      });
    }

    return res.status(200).json({
      success: true,
      roadmap,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid roadmap ID.",
      });
    }

    console.error("Fetch roadmap error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch roadmap.",
    });
  }
};




export const updateRoadmapProgress = async (req, res) => {
  try {
    const { itemId, completed } = req.body;

    if (
      typeof itemId !== "string" ||
      typeof completed !== "boolean"
    ) {
      return res.status(400).json({
        success: false,
        message: "itemId and completed are required.",
      });
    }

    const roadmap = await Roadmap.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!roadmap) {
      return res.status(404).json({
        success: false,
        message: "Roadmap not found.",
      });
    }

    const taskExists = roadmap.roadmapData.phases?.some((phase) =>
      phase.tasks?.some((task) => task.id === itemId)
    );

    if (!taskExists) {
      return res.status(400).json({
        success: false,
        message: "Task does not belong to this roadmap.",
      });
    }

    const update = completed
      ? { $addToSet: { completedItems: itemId } }
      : { $pull: { completedItems: itemId } };

    await Roadmap.updateOne(
      { _id: roadmap._id, user: req.user._id },
      update
    );

    return res.status(200).json({
      success: true,
      itemId,
      completed,
    });
  } catch (error) {
    console.error("Roadmap progress update error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update roadmap progress.",
    });
  }
};


export const updateLearningResourceProgress = async (req, res) => {
  try {
    const { taskId, resourceId, completed } = req.body;

    if (
      typeof taskId !== "string" ||
      typeof resourceId !== "string" ||
      typeof completed !== "boolean"
    ) {
      return res.status(400).json({
        success: false,
        message: "taskId, resourceId and completed are required.",
      });
    }

    const roadmap = await Roadmap.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!roadmap) {
      return res.status(404).json({
        success: false,
        message: "Roadmap not found.",
      });
    }

    const task = roadmap.roadmapData.phases?.flatMap(
      (phase) => phase.tasks || []
    ).find((item) => item.id === taskId);

    if (!task) {
      return res.status(400).json({
        success: false,
        message: "Task does not belong to this roadmap.",
      });
    }

    const resourceExists = task.learningMaterials?.some(
      (resource) => resource.id === resourceId
    );

    if (!resourceExists) {
      return res.status(400).json({
        success: false,
        message: "Resource does not belong to this task.",
      });
    }

    const progressId = `${taskId}:${resourceId}`;

    const update = completed
      ? { $addToSet: { completedLearningResources: progressId } }
      : { $pull: { completedLearningResources: progressId } };

    await Roadmap.updateOne(
      { _id: roadmap._id, user: req.user._id },
      update
    );

    return res.status(200).json({
      success: true,
      taskId,
      resourceId,
      completed,
    });
  } catch (error) {
    console.error("Learning resource progress update error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update learning resource progress.",
    });
  }
};