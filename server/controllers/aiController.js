import ai from "../configs/ai.js";
import Resume from "../models/Resume.js";
import User from "../models/User.js";
import { getFieldConfig, normalizeField } from "../utils/templateCatalog.js";

const parseJsonFromText = (text = "") => {
  const trimmed = text.trim();

  try {
    return JSON.parse(trimmed);
  } catch {
    // Fallback for models that wrap JSON in code fences or extra text.
    const fenced = trimmed.match(/```json\s*([\s\S]*?)\s*```/i);
    if (fenced?.[1]) return JSON.parse(fenced[1]);

    const start = trimmed.indexOf("{");
    const end = trimmed.lastIndexOf("}");
    if (start !== -1 && end !== -1 && end > start) {
      return JSON.parse(trimmed.slice(start, end + 1));
    }

    throw new Error("AI returned an invalid JSON payload");
  }
};

// controller for enhancing a resume's professional summary
// POST: /api/ai/enhance-pro-sum
export const enhanceProfessionalSummary = async (req, res) => {
  try {
    const { userContent } = req.body;

    if (!userContent) {
      return res.status(404).json({ message: "Missing required fields" });
    }

    const response = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL,
      messages: [
        {
          role: "system",
          content:
            "You are an expert in resume writing. Your task is to enhance the professional summary of a resume. The summary should be 1-2 sentences also highlighting key skills, experience, and career objectives. Make it compelling and ATS-friendly. and only return text no options or anything else.",
        },
        {
          role: "user",
          content: userContent,
        },
      ],
    });

    const enhancedContent = response.choices[0].message.content;
    return res.status(200).json({ enhancedContent });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// controller for enhancing a resume's job description
// POST: /api/ai/enhance-pro-sum
export const enhanceJobDescription = async (req, res) => {
  try {
    const { userContent } = req.body;

    if (!userContent) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const response = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL,
      messages: [
        {
          role: "system",
          content:
            "You are an expert in resume writing. Your task is to enhance the job description of a resume. The job description should be only 1-2 sentences also highlighting key responsibilities and achievements. Use action verbs and quantifiable results where possible. Make it ATS-friendly. and only return text no options or anything else.",
        },
        {
          role: "user",
          content: userContent,
        },
      ],
    });

    const enhancedContent = response.choices[0].message.content;
    return res.status(200).json({ enhancedContent });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// controller for uploading a resume to the database
// POST: /api/ai/upload-resume
export const uploadResume = async (req, res) => {
  try {
    const { resumeText, title } = req.body;
    const userId = req.userId;
    const normalizedResumeText = (resumeText || "").trim();
    const safeResumeText = normalizedResumeText.slice(0, 14000);
    const safeTitle = (title || "Imported Resume").trim();

    if (!normalizedResumeText) {
      return res.status(400).json({
        message:
          "Could not read text from this PDF. Please upload a text-based PDF (not a scanned image) or paste content manually.",
      });
    }

    const systemPrompt =
      "You are an expert resume parser. Return only valid JSON with the requested schema. Never add markdown or commentary.";

    const userPrompt = `Extract data from this resume text and return ONLY JSON with this exact top-level shape:
{
  "professional_summary": "",
  "skills": [""],
  "personal_info": {
    "image": "",
    "full_name": "",
    "profession": "",
    "email": "",
    "phone": "",
    "location": "",
    "linkedin": "",
    "github": "",
    "website": ""
  },
  "experience": [
    {
      "company": "",
      "position": "",
      "start_date": "",
      "end_date": "",
      "description": "",
      "is_current": false
    }
  ],
  "project": [
    {
      "name": "",
      "type": "",
      "description": ""
    }
  ],
  "education": [
    {
      "institution": "",
      "degree": "",
      "field": "",
      "graduation_date": "",
      "gpa": ""
    }
  ]
}

Rules:
- If a value is missing, use empty string or empty array.
- Dates should be strings.
- Keep keys exactly as specified.

Resume text:
${safeResumeText}`;

    const basePayload = {
      model: process.env.OPENAI_MODEL,
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],
    };

    let parsedData;
    try {
      const response = await ai.chat.completions.create({
        ...basePayload,
        response_format: { type: "json_object" },
      });
      parsedData = parseJsonFromText(response.choices?.[0]?.message?.content || "{}");
    } catch {
      // Some providers/models reject response_format=json_object. Retry without it.
      const response = await ai.chat.completions.create(basePayload);
      parsedData = parseJsonFromText(response.choices?.[0]?.message?.content || "{}");
    }

    const user = await User.findById(userId).select("careerProfile");
    const field = normalizeField(user?.careerProfile?.field);
    const fieldConfig = getFieldConfig(field);

    const newResume = await Resume.create({
      userId,
      title: safeTitle,
      template: fieldConfig.defaultTemplate,
      templateCategory: field,
      templateTags: [field, fieldConfig.tone],
      audienceProfile: {
        field,
        subfield: user?.careerProfile?.subfield || "",
        experienceLevel: user?.careerProfile?.experienceLevel || "entry",
        targetRole: user?.careerProfile?.targetRole || "",
      },
      ...parsedData,
    });

    return res.status(200).json({ resumeId: newResume._id });
  } catch (error) {
    return res.status(400).json({
      message:
        error?.message ||
        "Unable to parse this resume right now. Please try another PDF or paste text manually.",
    });
  }
};
