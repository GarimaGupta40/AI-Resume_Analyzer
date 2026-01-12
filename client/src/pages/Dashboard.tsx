import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { ResumeAnalysis } from "@shared/schema";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar 
} from "recharts";
import { Target, Trophy, AlertTriangle, CheckCircle, ArrowRight, BookOpen } from "lucide-react";

export default function Dashboard() {
  const [data, setData] = useState<ResumeAnalysis | null>(null);
  const [_, setLocation] = useLocation();

  useEffect(() => {
    // Retrieve mock data from storage
    const stored = sessionStorage.getItem("latestAnalysis");
    if (!stored) {
      setLocation("/upload");
      return;
    }
    setData(JSON.parse(stored));
  }, [setLocation]);

  if (!data) return null;

  const chartData = [
    { subject: 'Impact', A: 80, fullMark: 100 },
    { subject: 'Clarity', A: 90, fullMark: 100 },
    { subject: 'Keywords', A: 65, fullMark: 100 },
    { subject: 'Format', A: 95, fullMark: 100 },
    { subject: 'Brevity', A: 70, fullMark: 100 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 animate-in fade-in slide-in-from-bottom-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Analysis Dashboard</h1>
            <p className="text-muted-foreground mt-1">Detailed breakdown of your resume performance.</p>
          </div>
          <Link href="/suggestions">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white shadow-lg shadow-accent/20">
              View AI Suggestions <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="col-span-1 md:col-span-2 lg:col-span-1 bg-card rounded-2xl p-6 shadow-sm border border-border/50 relative overflow-hidden flex flex-col justify-center items-center text-center">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">ATS Score</h3>
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-secondary" />
                <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" className={`text-primary transition-all duration-1000 ease-out`} strokeDasharray={351.86} strokeDashoffset={351.86 - (351.86 * data.score) / 100} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-3xl font-bold">{data.score}</span>
                <span className="text-xs text-muted-foreground">/100</span>
              </div>
            </div>
            <p className="mt-4 text-sm font-medium text-primary">
              {data.score >= 80 ? "Excellent" : data.score >= 60 ? "Good Potential" : "Needs Work"}
            </p>
          </div>

          <StatCard title="Key Strengths" value={data.strengths.length} description="Areas where you stand out" icon={Trophy} delay={100} />
          <StatCard title="Critical Issues" value={data.weaknesses.length} description="Things that need fixing" icon={AlertTriangle} className="border-red-100 dark:border-red-900/20" trend="down" delay={200} />
          <StatCard title="Skills Found" value={data.matchedSkills.length} description="Matches job description" icon={CheckCircle} delay={300} />
        </div>

        {/* Charts & Graphs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Radar Chart */}
          <Card className="shadow-sm border-border/50">
            <CardHeader>
              <CardTitle>Resume Dimensions</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                  <PolarGrid stroke="var(--border)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="My Resume" dataKey="A" stroke="var(--primary)" fill="var(--primary)" fillOpacity={0.3} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--card)', borderRadius: '8px', border: '1px solid var(--border)' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Skill Gap Analysis */}
          <Card className="shadow-sm border-border/50">
            <CardHeader>
              <CardTitle>Skill Gap Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <SkillGroup title="Matched Skills" skills={data.matchedSkills} color="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 border-green-200" />
              <SkillGroup title="Missing Keywords" skills={data.missingSkills} color="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300 border-red-200" />
              <SkillGroup title="Recommended to Add" skills={data.recommendedSkills} color="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300 border-yellow-200" />
            </CardContent>
          </Card>
        </div>

        {/* Section Analysis Table */}
        <Card className="shadow-sm border-border/50 overflow-hidden">
          <CardHeader>
            <CardTitle>Section-by-Section Breakdown</CardTitle>
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground uppercase font-medium text-xs">
                <tr>
                  <th className="px-6 py-4">Section</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">AI Feedback</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <SectionRow title="Professional Summary" status="Needs Improvement" feedback={data.summary} />
                <SectionRow title="Work Experience" status="Good" feedback={data.experience} />
                <SectionRow title="Skills" status="Excellent" feedback={data.skills} />
                <SectionRow title="Education" status="Good" feedback={data.education} />
              </tbody>
            </table>
          </div>
        </Card>

      </main>
    </div>
  );
}

function SkillGroup({ title, skills, color }: { title: string, skills: string[], color: string }) {
  return (
    <div>
      <h4 className="text-sm font-semibold mb-3 text-muted-foreground">{title}</h4>
      <div className="flex flex-wrap gap-2">
        {skills.map(skill => (
          <span key={skill} className={`px-3 py-1 rounded-full text-xs font-medium border ${color}`}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionRow({ title, status, feedback }: { title: string, status: string, feedback: string }) {
  const isGood = status === "Good" || status === "Excellent";
  return (
    <tr className="bg-card hover:bg-muted/30 transition-colors">
      <td className="px-6 py-4 font-medium">{title}</td>
      <td className="px-6 py-4">
        <Badge variant={isGood ? "default" : "destructive"} className={isGood ? "bg-green-600 hover:bg-green-700" : ""}>
          {status}
        </Badge>
      </td>
      <td className="px-6 py-4 text-muted-foreground">{feedback}</td>
    </tr>
  );
}
