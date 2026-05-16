import { Router } from "express";
import { z } from "zod";
import { getCareerGuidance } from "../lib/gemini.js";
import { toSessionDTO } from "../lib/session-mapper.js";
import { AssessmentSession } from "../models/AssessmentSession.js";

const router = Router();

const personalDataSchema = z.object({
  fullName: z.string().min(2),
  age: z.coerce.number().min(14).max(100),
  education: z.string().min(2),
  currentStatus: z.string().min(2),
  interests: z.string().min(3),
  skills: z.string().min(3),
  location: z.string().optional(),
  workPreference: z.string().optional(),
});

router.post("/", async (req, res) => {
  try {
    const personalData = personalDataSchema.parse(req.body);

    const session = await AssessmentSession.create({
      personalData,
      messages: [],
      status: "questioning",
      questionCount: 0,
    });

    const guidance = await getCareerGuidance(personalData, [], 0);

    if (guidance.type === "question") {
      session.messages.push({
        role: "assistant",
        content: guidance.message,
        createdAt: new Date(),
      });
      session.questionCount = 1;
      await session.save();
    } else {
      session.messages.push({
        role: "assistant",
        content: `Based on your profile, I recommend: ${guidance.recommendation.primaryCareer}`,
        createdAt: new Date(),
      });
      session.status = "complete";
      session.recommendation = guidance.recommendation;
      await session.save();
    }

    res.status(201).json({ session: toSessionDTO(session) });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: "Invalid input", details: error.flatten() });
      return;
    }
    console.error("POST /api/sessions:", error);
    res.status(500).json({ error: "Failed to start assessment" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const session = await AssessmentSession.findById(req.params.id);
    if (!session) {
      res.status(404).json({ error: "Session not found" });
      return;
    }
    res.json({ session: toSessionDTO(session) });
  } catch (error) {
    console.error("GET /api/sessions/:id:", error);
    res.status(500).json({ error: "Failed to fetch session" });
  }
});

export default router;
