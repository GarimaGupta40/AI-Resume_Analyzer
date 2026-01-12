import { useMutation } from "@tanstack/react-query";
import { api, type ResumeAnalysis, type ImprovementSuggestion } from "@shared/routes"; // In real scenario, use schema
import { useToast } from "./use-toast";
import { useLocation } from "wouter";

// Since backend is simulated in this request, we'll mock the response logic here
// But structurally, this is how we'd wire it up to the real API
// In a real app, `mutationFn` would be: 
// mutationFn: async (data) => { const res = await fetch(api.analyze.process.path...); return res.json(); }

// MOCK DATA for simulation
const MOCK_ANALYSIS: ResumeAnalysis = {
  score: 78,
  summary: "Your resume shows strong potential but lacks quantitative achievements in the experience section.",
  experience: "Good progression, but role descriptions are generic. Use more action verbs.",
  skills: "Strong technical skills, but soft skills are underrepresented.",
  education: "Education section is clear and concise.",
  strengths: ["Clear Layout", "Relevant Tech Stack", "Good Contact Info"],
  weaknesses: ["Missing Metrics", "Generic Summary", "Typos in Project Section"],
  matchedSkills: ["React", "TypeScript", "Node.js", "Git"],
  missingSkills: ["Docker", "AWS", "CI/CD", "Unit Testing"],
  recommendedSkills: ["GraphQL", "Next.js", "System Design"],
};

const MOCK_SUGGESTIONS: ImprovementSuggestion[] = [
  {
    id: "1",
    category: "Experience",
    current: "Worked on frontend development using React.",
    suggested: "Architected and implemented scalable frontend components using React, reducing load times by 40%.",
    reason: "Adds impact and metrics.",
  },
  {
    id: "2",
    category: "Summary",
    current: "Software Engineer looking for a job.",
    suggested: "Results-driven Software Engineer with 3+ years of experience in full-stack development, specializing in MERN stack.",
    reason: "More professional and specific.",
  },
  {
    id: "3",
    category: "Skills",
    current: "Skills: JS, Python, coding.",
    suggested: "Technical Skills: JavaScript (ES6+), Python (Django/Flask), Data Structures & Algorithms.",
    reason: "Proper categorization and terminology.",
  },
];

export function useAnalyzeResume() {
  const { toast } = useToast();
  const [_, setLocation] = useLocation();

  return useMutation({
    mutationFn: async ({ text, role }: { text: string; role: string }) => {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      // In a real app, we would validate input and call API
      if (!text || text.length < 50) {
        throw new Error("Resume content is too short. Please paste more text.");
      }

      // Return mock data with some randomization based on role (for demo fun)
      const randomScore = Math.floor(Math.random() * (95 - 60 + 1) + 60);
      return { ...MOCK_ANALYSIS, score: randomScore };
    },
    onSuccess: (data) => {
      // Store result in local storage or state management (simplified for demo: passing via route state not possible in wouter simply, so we'll use a global store or just mock re-fetch in the next page. 
      // ideally we persist this data. For this demo, we'll cheat and save to sessionStorage)
      sessionStorage.setItem("latestAnalysis", JSON.stringify(data));
      setLocation("/dashboard");
      toast({
        title: "Analysis Complete",
        description: "Your resume has been successfully analyzed.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Analysis Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useGetSuggestions() {
  return useMutation({
    mutationFn: async ({ role }: { role: string }) => {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return MOCK_SUGGESTIONS;
    },
  });
}
