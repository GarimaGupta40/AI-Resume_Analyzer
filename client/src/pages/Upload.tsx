import { useState } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { UploadCloud, FileText, Check, Loader2 } from "lucide-react";
import { useAnalyzeResume } from "@/hooks/use-analysis";
import { Label } from "@/components/ui/label";

const ROLES = [
  "Software Engineer",
  "Frontend Developer",
  "Backend Developer",
  "Data Scientist",
  "Product Manager",
  "UX Designer"
];

export default function Upload() {
  const [activeTab, setActiveTab] = useState<"upload" | "paste">("paste");
  const [role, setRole] = useState("");
  const [text, setText] = useState("");
  const { mutate, isPending } = useAnalyzeResume();

  const handleAnalyze = () => {
    mutate({ text, role });
  };

  return (
    <div className="min-h-screen bg-secondary/30">
      <Navbar />
      
      <main className="pt-32 pb-16 px-4 max-w-4xl mx-auto">
        <div className="mb-8 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h1 className="text-3xl font-bold text-foreground mb-2">Analyze Your Resume</h1>
          <p className="text-muted-foreground">Upload your PDF or paste your resume text to get started.</p>
        </div>

        <Card className="border-border/50 shadow-xl overflow-hidden bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
          <CardHeader className="border-b border-border/50 bg-secondary/20">
            <div className="flex justify-center space-x-2 p-1 bg-background/50 rounded-lg w-fit mx-auto border border-border/50">
              <Button
                variant={activeTab === "upload" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("upload")}
                className="w-32 rounded-md"
              >
                <UploadCloud className="w-4 h-4 mr-2" />
                Upload PDF
              </Button>
              <Button
                variant={activeTab === "paste" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("paste")}
                className="w-32 rounded-md"
              >
                <FileText className="w-4 h-4 mr-2" />
                Paste Text
              </Button>
            </div>
          </CardHeader>
          
          <CardContent className="p-8 space-y-8">
            <div className="space-y-4">
              <Label className="text-base font-semibold">Target Job Role</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger className="h-12 text-base bg-background/50">
                  <SelectValue placeholder="Select the role you're applying for..." />
                </SelectTrigger>
                <SelectContent>
                  {ROLES.map((r) => (
                    <SelectItem key={r} value={r}>{r}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {activeTab === "upload" ? (
              <div className="border-2 border-dashed border-border hover:border-primary/50 transition-colors rounded-xl p-12 text-center bg-secondary/10 cursor-pointer group">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <UploadCloud className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Drag & drop your resume</h3>
                <p className="text-sm text-muted-foreground mb-6">Supported formats: PDF, DOCX (Max 5MB)</p>
                <Button variant="outline">Browse Files</Button>
                <p className="mt-4 text-xs text-muted-foreground italic">
                  * Note: File parsing is simulated in this demo. Please use "Paste Text" for testing.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <Label className="text-base font-semibold">Resume Content</Label>
                <Textarea 
                  placeholder="Paste your resume text here..." 
                  className="min-h-[300px] p-4 text-base font-mono bg-background/50 resize-y focus:ring-primary/20"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <div className="flex justify-between text-xs text-muted-foreground px-1">
                  <span>Minimum 50 characters</span>
                  <span>{text.length} chars</span>
                </div>
              </div>
            )}

            <div className="pt-4 flex justify-end">
              <Button 
                size="lg" 
                className="w-full sm:w-auto px-8 h-12 text-base shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
                onClick={handleAnalyze}
                disabled={!role || (activeTab === "paste" && text.length < 50) || isPending}
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    Run Analysis
                    <Check className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
