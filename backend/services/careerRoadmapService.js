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
                relatedSkills: {type: "ARRAY", items: { type: "STRING" },},
                learningMaterials: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      type: { type: "string" },
                      title: { type: "string" },
                      url: { type: "string" },
                    },
                    required: ["type", "title", "url"],
                  },
                },
              },
              required: [
                "title",
                "description",
                "estimatedHours",
                "deliverable",
                "learningMaterials",
                "relatedSkills",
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
You are an expert career coach and technical curriculum designer. Create a practical, personalized career roadmap that helps the candidate progress from their current resume-backed level toward the target role.

TARGET ROLE:
${targetRole}

CANDIDATE RESUME INFORMATION:
Skills: ${(resume.skills || []).join(", ")}
Missing skills: ${(resume.missingSkills || []).join(", ")}
Education: ${JSON.stringify(resume.education || [])}
Projects: ${JSON.stringify(resume.projects || [])}
Experience: ${JSON.stringify(resume.experience || [])}

ROADMAP DESIGN:
- Base the roadmap on the candidate's provided resume information and the target role.
- Start from the candidate's demonstrated skills and knowledge. Do not assume unlisted skills, experience, certifications, or achievements.
- Use the provided missing skills to identify relevant learning gaps. Do not treat a missing skill as an already learned skill.
- Organize the roadmap into 4 to 6 ordered phases, moving from foundational gaps to role-relevant application and interview readiness.
- Each phase must contain 3 to 6 distinct, actionable tasks.
- Make each task specific enough that the candidate can understand what to do without needing to guess.
- Order tasks so that prerequisites are covered before dependent tasks. Avoid unnecessary repetition across phases.
- Include hands-on practice and practical deliverables, not only watching, reading, or memorizing.
- Include one capstone project that demonstrates skills relevant to the target role. Build it on skills covered earlier in the roadmap.
- Include role-relevant interview preparation, such as technical concepts, problem-solving, project discussion, or behavioral preparation where appropriate.
- Keep the roadmap focused on the target role. Avoid unrelated topics and generic advice.

TASK REQUIREMENTS:
- Every task must have a clear title, concise description, realistic estimated time, and concrete deliverable.
- Make the deliverable observable or verifiable, such as a working feature, completed exercise set, documented design, or project artifact.
- Estimate time in hours based on the task's scope. Use a positive, realistic number; do not use vague estimates.
- Keep task scope manageable. Split tasks that would otherwise be too large into smaller tasks.
- Use the exact task fields and data types defined in the requested JSON schema. Do not add extra fields.

RELATED SKILLS:
- Every task must include a "relatedSkills" array.
- Include only skill names directly relevant to completing that task.
- Select skill names only from the candidate's provided Skills and Missing skills lists.
- Preserve the skill names exactly as provided; do not invent, rename, broaden, or add skills.
- A task may relate to a missing skill because it is intended to help the candidate learn that skill.
- If none of the provided skill names is directly relevant, return an empty array for "relatedSkills".
- Do not list a skill merely because it is generally useful for the target role.

LEARNING MATERIALS:
- Return "learningMaterials" as an empty array for every task.
- Do not generate, guess, or include learning resource URLs, links, titles, or recommendations.
- Do not place URLs in any other field.

ACCURACY AND OUTPUT:
- Do not claim the candidate has completed a task or already possesses a skill unless the resume information supports that claim.
- Do not invent candidate details, job requirements, credentials, or project outcomes.
- If the resume information is insufficient for a specific detail, keep the roadmap appropriately general rather than fabricating information.
- Return only valid data matching the requested JSON schema. Do not include Markdown, explanations, or text outside the JSON response.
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