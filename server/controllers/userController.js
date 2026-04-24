import bcrypt, { hashSync } from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Resume from "../models/Resume.js";
import { getFieldConfig, normalizeField } from "../utils/templateCatalog.js";

const generateToken = (userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
  return token;
};

// POST: /api/users/register
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, careerProfile } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const user = await User.findOne({ email });

    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const normalizedField = normalizeField(careerProfile?.field);
    const fieldConfig = getFieldConfig(normalizedField);
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      careerProfile: {
        field: normalizedField,
        subfield: careerProfile?.subfield || "",
        experienceLevel: careerProfile?.experienceLevel || "entry",
        targetRole: careerProfile?.targetRole || "",
        preferredTone: careerProfile?.preferredTone || fieldConfig.tone,
        preferredSections:
          careerProfile?.preferredSections || fieldConfig.defaultSections,
      },
    });

    const token = generateToken(newUser._id);

    newUser.password = undefined;

    return res
      .status(201)
      .json({ message: "User created successfully", token, user: newUser });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// POST: /api/users/login
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    if (!user.comparePassword(password)) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = generateToken(user._id);

    user.password = undefined;

    return res.status(200).json({ message: "Login successfully", token, user });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// GET: /api/users/data
export const getUserById = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.password = undefined;

    return res.status(200).json({ user });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// PUT: /api/users/profile
export const updateUserProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const { name, careerProfile } = req.body;

    const existingUser = await User.findById(userId);

    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const normalizedField = normalizeField(
      careerProfile?.field || existingUser.careerProfile?.field
    );
    const fieldConfig = getFieldConfig(normalizedField);

    const nextCareerProfile = {
      field: normalizedField,
      subfield:
        careerProfile?.subfield ?? existingUser.careerProfile?.subfield ?? "",
      experienceLevel:
        careerProfile?.experienceLevel ||
        existingUser.careerProfile?.experienceLevel ||
        "entry",
      targetRole:
        careerProfile?.targetRole ?? existingUser.careerProfile?.targetRole ?? "",
      preferredTone:
        careerProfile?.preferredTone ||
        existingUser.careerProfile?.preferredTone ||
        fieldConfig.tone,
      preferredSections:
        careerProfile?.preferredSections ||
        existingUser.careerProfile?.preferredSections ||
        fieldConfig.defaultSections,
    };

    const payload = {
      careerProfile: nextCareerProfile,
    };

    if (typeof name === "string" && name.trim()) {
      payload.name = name.trim();
    }

    const user = await User.findByIdAndUpdate(
      userId,
      payload,
      { new: true }
    );

    user.password = undefined;

    return res.status(200).json({
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// GET: /api/users/resumes
export const getUserResumes = async (req, res) => {
  try {
    const userId = req.userId;

    const resumes = await Resume.find({ userId });

    return res.status(200).json({ resumes });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
