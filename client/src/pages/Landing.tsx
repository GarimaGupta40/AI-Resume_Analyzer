import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, FileSearch, Sparkles, TrendingUp } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <main className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 mr-2 fill-primary/20" />
            AI-Powered Resume Optimization
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground max-w-4xl mx-auto leading-tight">
            Beat the ATS & <span className="text-gradient">Land Your Dream Job</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Stop getting rejected by robots. Our AI analyzes your resume against job descriptions to increase your interview chances by up to 3x.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/upload">
              <Button size="lg" className="h-14 px-8 text-base rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all">
                Analyze My Resume Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="h-14 px-8 text-base rounded-full border-2 hover:bg-secondary/50">
              View Sample Report
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-24 grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={FileSearch}
            title="Instant ATS Scan"
            description="Get a detailed breakdown of how Applicant Tracking Systems see your resume."
            delay={100}
          />
          <FeatureCard 
            icon={Sparkles}
            title="AI Suggestions"
            description="Smart, actionable rewrites for your bullet points to maximize impact."
            delay={200}
          />
          <FeatureCard 
            icon={TrendingUp}
            title="Skill Gap Analysis"
            description="Identify exactly which keywords you're missing for your target role."
            delay={300}
          />
        </div>

        {/* Social Proof / Stats */}
        <div className="mt-24 py-12 border-y border-border/50 bg-secondary/20 rounded-3xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <Stat number="10k+" label="Resumes Analyzed" />
            <Stat number="95%" label="Success Rate" />
            <Stat number="3x" label="More Interviews" />
            <Stat number="24/7" label="AI Availability" />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 text-center text-muted-foreground">
          <p>© 2024 AI Resume Analyzer. Built for demo purposes.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description, delay }: { icon: any, title: string, description: string, delay: number }) {
  return (
    <div 
      className="p-8 rounded-3xl bg-card border border-border/50 shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300 group"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-xl font-bold mb-3 text-foreground">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}

function Stat({ number, label }: { number: string, label: string }) {
  return (
    <div>
      <div className="text-4xl font-bold text-foreground mb-1">{number}</div>
      <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{label}</div>
    </div>
  );
}
