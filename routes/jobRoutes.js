import express from "express";
import Job from "../models/Job.js";

const router = express.Router();

// ✅ GET → Get all jobs or search by title/company/skills/description/location
router.get("/", async (req, res) => {
  try {
    const { search } = req.query;

    // default (show all jobs)
    let query = {};

    if (search && search.trim() !== "") {
      const regex = new RegExp(search, "i"); // "i" = case-insensitive search

      query = {
        $or: [
          { title: regex },
          { company: regex },
          { description: regex },
          { location: regex },
          { skills: regex }, // array field search
        ],
      };
    }

    const jobs = await Job.find(query).sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    console.error("❌ Error fetching jobs:", error);
    res.status(500).json({ message: "Server error while fetching jobs" });
  }
});

// ✅ POST → Add a new job (with auto-detected skills)
router.post("/", async (req, res) => {
  try {
    const { title, company, location, type, salary, description } = req.body;

    // Auto detect skills from title/description
    const text = `${title} ${description}`.toLowerCase();
    const detectedSkills = [];

    if (text.includes("react")) detectedSkills.push("react");
    if (text.includes("node")) detectedSkills.push("node");
    if (text.includes("frontend")) detectedSkills.push("frontend");
    if (text.includes("backend")) detectedSkills.push("backend");
    if (text.includes("full")) detectedSkills.push("full stack");
    if (text.includes("tailwind")) detectedSkills.push("tailwind");
    if (text.includes("javascript")) detectedSkills.push("javascript");
    if (text.includes("express")) detectedSkills.push("express");
    if (text.includes("mongo")) detectedSkills.push("mongodb");

    const job = new Job({
      title,
      company,
      location,
      type,
      salary,
      description,
      skills: detectedSkills,
    });

    await job.save();
    res.status(201).json({ message: "✅ Job added successfully!", job });
  } catch (error) {
    console.error("❌ Error adding job:", error);
    res.status(500).json({ message: "Server error while adding job" });
  }
});

export default router;
