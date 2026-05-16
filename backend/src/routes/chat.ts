import { Router } from "express";
import { z } from "zod";
import { getCareerGuidance } from "../lib/gemini.js";
import { toSessionDTO } from "../lib/session-mapper.js";
import { AssessmentSession } from "../models/AssessmentSession.js";

const router = Router();

const chatSchema = z.object({
  sessionId: z.string().min(1),
  answer: z.string().min(1).max(2000),
});

router.post("/", async (req, res) => {
  try {
    const { sessionId, answer } = chatSchema.parse(req.body);

    const session = await AssessmentSession.findById(sessionId);
    if (!session) {
      res.status(404).json({ error: "Session not found" });
      return;
    }

    if (session.status === "complete") {
      res.status(400).json({
        error: "Assessment already completed",
        session: toSessionDTO(session),
      });
      return;
    }

    session.messages.push({
      role: "user",
      content: answer.trim(),
      createdAt: new Date(),
    });

    const messages = session.messages.map((m) => ({
      role: m.role as "assistant" | "user",
      content: m.content,
      createdAt: new Date(m.createdAt).toISOString(),
    }));

    const guidance = await getCareerGuidance(
      session.personalData,
      messages,
      session.questionCount
    );

    if (guidance.type === "question") {
      session.messages.push({
        role: "assistant",
        content: guidance.message,
        createdAt: new Date(),
      });
      session.questionCount += 1;
    } else {
      session.status = "complete";
      session.recommendation = guidance.recommendation;
      session.messages.push({
        role: "assistant",
        content: `Your recommended career path is **${guidance.recommendation.primaryCareer}**. View your full results below.`,
        createdAt: new Date(),
      });
    }

    await session.save();
    res.json({ session: toSessionDTO(session) });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: "Invalid input", details: error.flatten() });
      return;
    }
    console.error("POST /api/chat:", error);
    res.status(500).json({ error: "Failed to process answer" });
  }
});

export default router;
