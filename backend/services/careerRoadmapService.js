import ai from "../config/gemini.js";

const roadmapSchema = {
  type: "object",
  properties: {
    title: { type: "string" },
    summary: { type: "string" },
    targetRole: { type: "string" },
    estimatedWeeks: { type: "number" },
    phases: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          objective: { type: "string" },
          tasks: {
            type: "array",
            items: {
              type: "object",
              properties: {
                title: { type: "string" },
                description: { type: "string" },
                estimatedHours: { type: "number" },
                deliverable: { type: "string" },
              },
              required: [
                "title",
                "description",
                "estimatedHours",
                "deliverable",
              ],
            },
          },
        },
        required: ["title", "objective", "tasks"],
      },
    },
    capstoneProject: {
      type: "object",
      properties: {
        title: { type: "string" },
        description: { type: "string" },
        milestones: {
          type: "array",
          items: { type: "string" },
        },
      },
      required: ["title", "description", "milestones"],
    },
    interviewPreparation: {
      type: "array",
      items: { type: "string" },
    },
  },
  required: [
    "title",
    "summary",
    "targetRole",
    "estimatedWeeks",
    "phases",
    "capstoneProject",
    "interviewPreparation",
  ],
};

export const generateCareerRoadmap = async ({ resume, targetRole }) => {
  const prompt = `
Create a practical, personalized career roadmap for the target role.

Target role:
${targetRole}

Candidate resume information:
Skills: ${(resume.skills || []).join(", ")}
Missing skills: ${(resume.missingSkills || []).join(", ")}
Education: ${JSON.stringify(resume.education || [])}
Projects: ${JSON.stringify(resume.projects || [])}
Experience: ${JSON.stringify(resume.experience || [])}

Requirements:
- Build a beginner-friendly but role-relevant roadmap based on the candidate's current skills.
- Organize it into 4 to 6 ordered phases.
- Each phase must contain 3 to 6 actionable tasks.
- Tasks must include a realistic time estimate and a concrete deliverable.
- Include one capstone project that demonstrates readiness for the target role.
- Include interview preparation topics relevant to the role.
- Avoid generic advice and avoid claiming the candidate has skills or experience not listed above.
- Do not invent URLs or links to learning resources.
- Return only data matching the requested JSON schema.
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      temperature: 0.3,
      responseMimeType: "application/json",
      responseSchema: roadmapSchema,
    },
  });

  let roadmap;

  try {
    roadmap = JSON.parse(response.text);
  } catch (error) {
    console.error("Invalid roadmap JSON:", response.text);
    throw new Error("Gemini returned invalid roadmap JSON.");
  }

  if (!Array.isArray(roadmap.phases) || roadmap.phases.length === 0) {
    throw new Error("Generated roadmap is incomplete.");
  }

  return roadmap;
};