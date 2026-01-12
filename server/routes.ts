import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Mock Analysis Endpoint
  app.post(api.analyze.process.path, (req, res) => {
    // Simulate AI processing delay
    setTimeout(() => {
      res.json({
        score: Math.floor(Math.random() * (95 - 60) + 60), // Random score between 60-95
        summary: "The professional summary is concise but lacks specific achievements. It effectively outlines years of experience but could benefit from more quantifiable metrics.",
        experience: "Strong use of action verbs. However, some bullet points are too generic. Consider adding result-oriented details.",
        skills: "Good technical coverage. The candidate demonstrates proficiency in core technologies required for the role.",
        education: "Education section is clear and well-formatted.",
        strengths: ["Clear Formatting", "Relevant Keywords", "Strong Action Verbs"],
        weaknesses: ["Lack of Metrics", "Generic Summary", "Missing Soft Skills"],
        matchedSkills: ["React", "TypeScript", "Node.js", "Git"],
        missingSkills: ["Docker", "AWS", "Kubernetes"],
        recommendedSkills: ["GraphQL", "Next.js", "CI/CD Pipelines"]
      });
    }, 1500);
  });

  // Mock Suggestions Endpoint
  app.post(api.analyze.suggestions.path, (req, res) => {
    setTimeout(() => {
      res.json([
        {
          id: "1",
          category: "Impact",
          current: "Responsible for building UI components.",
          suggested: "Architected and built reusable UI components, reducing development time by 30%.",
          reason: "Using numbers to quantify impact makes the achievement more concrete."
        },
        {
          id: "2",
          category: "Clarity",
          current: "Worked on the backend API.",
          suggested: "Designed and implemented scalable RESTful APIs serving 10k+ daily users.",
          reason: "Adding context about scale and responsibility shows seniority."
        },
        {
          id: "3",
          category: "Action Verbs",
          current: "Helped with database migration.",
          suggested: "Spearheaded critical database migration, ensuring zero downtime during transition.",
          reason: "Stronger action verbs demonstrate leadership and ownership."
        }
      ]);
    }, 1000);
  });

  return httpServer;
}
