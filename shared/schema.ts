import { pgTable, text, serial, integer, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Although we are using mock data, we define the schema for type safety
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull(),
});

export const insertUserSchema = createInsertSchema(users);

// API Schemas for Resume Analysis
export const analysisSchema = z.object({
  score: z.number(),
  summary: z.string(),
  experience: z.string(),
  skills: z.string(),
  education: z.string(),
  strengths: z.array(z.string()),
  weaknesses: z.array(z.string()),
  matchedSkills: z.array(z.string()),
  missingSkills: z.array(z.string()),
  recommendedSkills: z.array(z.string()),
});

export const suggestionSchema = z.object({
  id: z.string(),
  category: z.string(),
  current: z.string(),
  suggested: z.string(),
  reason: z.string(),
});

export type ResumeAnalysis = z.infer<typeof analysisSchema>;
export type ImprovementSuggestion = z.infer<typeof suggestionSchema>;
