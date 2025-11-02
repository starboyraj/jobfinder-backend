import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
    },
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },
    type: {
      type: String,
      enum: ["Full-Time", "Part-Time", "Internship", "Remote"],
      default: "Full-Time",
    },
    salary: {
      type: String,
      default: "Not Disclosed",
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Job description is required"],
      trim: true,
    },
    skills: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

// ✅ Text Indexing for Better Search (important for search API)
jobSchema.index({
  title: "text",
  company: "text",
  location: "text",
  description: "text",
  skills: "text",
});

// ✅ Optional: convert skills to lowercase automatically
jobSchema.pre("save", function (next) {
  if (this.skills && this.skills.length > 0) {
    this.skills = this.skills.map((s) => s.toLowerCase());
  }
  next();
});

const Job = mongoose.model("Job", jobSchema);
export default Job;


