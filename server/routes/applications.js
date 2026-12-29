import { Router } from "express";
import Application from "../models/Application.js";
import { analyzeApplication } from "../services/groqMatcher.js";
import { isValidObjectId } from "mongoose";

const router = Router();

// list applications
router.get("/", async (_req, res) => {
  try {
    const apps = await Application.find().sort({ createdAt: -1 });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch applications" });
  }
});

// analyse and save application
router.post("/", async (req, res) => {
  try {
    const rawText =
      typeof req.body?.rawText === "string" ? req.body.rawText.trim() : "";

    if (!rawText) {
      return res.status(400).json({ error: "rawText is required" });
    }

    const requirements = Array.isArray(req.body?.requirements)
      ? req.body.requirements
      : [];

    let aiFailed = false;
    let aiNotice = "";
    let parsed = {};

    try {
      parsed = await analyzeApplication(rawText, requirements);
    } catch (err) {
      aiFailed = true;
      aiNotice = err.message;
    }

    const requirementMatches = Array.isArray(parsed.requirementMatches)
      ? parsed.requirementMatches
      : [];

    const metCount = requirementMatches.filter((r) => Boolean(r?.met)).length;
    const matchPercentage =
      requirementMatches.length > 0
        ? Math.round((metCount / requirementMatches.length) * 100)
        : 0;

    // check if duplicate
    const email =
      typeof parsed.email === "string" ? parsed.email.trim().toLowerCase() : "";
    const existing = email ? await Application.findOne({ email }) : null;
    const isDuplicate = Boolean(existing);

    const created = await Application.create({
      rawText,
      name: typeof parsed.name === "string" ? parsed.name.trim() : "",
      email,
      skills: Array.isArray(parsed.skills) ? parsed.skills.map(String) : [],
      links: Array.isArray(parsed.links) ? parsed.links.map(String) : [],
      availability:
        typeof parsed.availability === "string" ? parsed.availability.trim() : "",
      summary: typeof parsed.summary === "string" ? parsed.summary.trim() : "",
      requirementMatches,
      matchPercentage,
      isDuplicate,
      aiFailed,
      aiNotice,
    });

    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: "Failed to save application" });
  }
});

const ALLOWED_STATUSES = new Set([
  "Pending",
  "Take forward",
  "Hold"
]);

router.patch("/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ error: "Invalid application ID" });
    }

    const status = typeof req.body?.status === "string" ? req.body.status.trim() : "";
    if (!ALLOWED_STATUSES.has(status)) {
      return res.status(400).json({ error: "Invalid status value" });
    }

    const updated = await Application.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "Application not found" });
    }

    res.json(updated);
  } catch (err) {
    console.error("Status update failed: ", err);
    res.status(500).json({ error: "Failed to update status" });
  }
});

export default router;