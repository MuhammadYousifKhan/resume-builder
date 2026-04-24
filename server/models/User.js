import mongoose from "mongoose";
import bcrypt from "bcrypt";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    careerProfile: {
      field: { type: String, default: "tech" },
      subfield: { type: String, default: "" },
      experienceLevel: { type: String, default: "entry" },
      targetRole: { type: String, default: "" },
      preferredTone: { type: String, default: "modern" },
      preferredSections: [{ type: String }],
    },
  },
  { timestamps: true }
);

UserSchema.methods.comparePassword = function (password) {
  return bcrypt.compareSync(password, this.password);
};

const User = mongoose.model("User", UserSchema);

export default User;
