import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import type { CareerRecommendation, PersonalData } from "../types/assessment.js";

const messageSchema = new Schema(
  {
    role: { type: String, enum: ["assistant", "user"], required: true },
    content: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const personalDataSchema = new Schema<PersonalData>(
  {
    fullName: { type: String, required: true },
    age: { type: Number, required: true },
    education: { type: String, required: true },
    currentStatus: { type: String, required: true },
    interests: { type: String, required: true },
    skills: { type: String, required: true },
    location: { type: String },
    workPreference: { type: String },
  },
  { _id: false }
);

const recommendationSchema = new Schema<CareerRecommendation>(
  {
    primaryCareer: { type: String, required: true },
    matchScore: { type: Number, required: true },
    summary: { type: String, required: true },
    alternativeCareers: { type: [String], default: [] },
    strengths: { type: [String], default: [] },
    skillGaps: { type: [String], default: [] },
    nextSteps: { type: [String], default: [] },
    educationPath: { type: String, required: true },
  },
  { _id: false }
);

const assessmentSessionSchema = new Schema(
  {
    personalData: { type: personalDataSchema, required: true },
    messages: { type: [messageSchema], default: [] },
    status: {
      type: String,
      enum: ["questioning", "complete"],
      default: "questioning",
    },
    questionCount: { type: Number, default: 0 },
    recommendation: { type: recommendationSchema },
  },
  { timestamps: true }
);

export type AssessmentSessionDocument = InferSchemaType<
  typeof assessmentSessionSchema
> & {
  _id: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
};

export const AssessmentSession: Model<AssessmentSessionDocument> =
  mongoose.models.AssessmentSession ??
  mongoose.model("AssessmentSession", assessmentSessionSchema);
