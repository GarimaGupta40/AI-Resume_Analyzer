import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useGetSuggestions } from "@/hooks/use-analysis";
import { Loader2, RefreshCw, Copy, ArrowLeft, Wand2 } from "lucide-react";
import { ImprovementSuggestion } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function Suggestions() {
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  const { mutate, isPending } = useGetSuggestions();
  const [suggestions, setSuggestions] = useState<ImprovementSuggestion[]>([]);

  useEffect(() => {
    // In a real app, we'd probably already have this in query cache or pass via state
    // For this flow, we fetch them on mount
    mutate({ role: "Software Engineer" }, {
      onSuccess: (data) => setSuggestions(data)
    });
  }, []);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard",
      description: "You can now paste this into your resume editor.",
    });
  };

  const handleRegenerate = () => {
    mutate({ role: "Software Engineer" }, {
      onSuccess: (data) => {
        setSuggestions(data);
        toast({
          title: "Suggestions Refreshed",
          description: "New AI suggestions have been generated.",
        });
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <Link href="/dashboard" className="text-sm text-primary hover:underline flex items-center mb-2">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Dashboard
            </Link>
            <h1 className="text-3xl font-bold text-foreground flex items-center">
              AI Improvement Suggestions
              <Wand2 className="ml-3 w-6 h-6 text-accent" />
            </h1>
            <p className="text-muted-foreground">Actionable rewrites to boost your impact score.</p>
          </div>
          <Button 
            variant="outline" 
            onClick={handleRegenerate} 
            disabled={isPending}
            className="border-primary/20 hover:bg-primary/5 hover:text-primary"
          >
            {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <RefreshCw className="w-4 h-4 mr-2" />}
            Regenerate Suggestions
          </Button>
        </div>

        {/* Loading State */}
        {isPending && suggestions.length === 0 && (
          <div className="py-20 text-center space-y-4">
            <Loader2 className="w-10 h-10 text-primary animate-spin mx-auto" />
            <p className="text-muted-foreground">AI is crafting better bullet points for you...</p>
          </div>
        )}

        {/* Suggestions List */}
        <div className="space-y-6">
          {suggestions.map((item, index) => (
            <Card key={item.id} className="overflow-hidden border-border/50 shadow-md animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="bg-secondary/30 px-6 py-3 border-b border-border flex justify-between items-center">
                <span className="font-semibold text-sm text-foreground">{item.category} Section</span>
                <span className="text-xs text-muted-foreground px-2 py-1 bg-background rounded-full border border-border">
                  Reason: {item.reason}
                </span>
              </div>
              <CardContent className="p-0 grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
                {/* Before */}
                <div className="p-6 bg-red-50/30 dark:bg-red-900/10 space-y-2">
                  <span className="text-xs font-bold text-red-500 uppercase tracking-wider">Original</span>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.current}</p>
                </div>
                
                {/* After */}
                <div className="p-6 bg-green-50/30 dark:bg-green-900/10 space-y-4 relative group">
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-green-600 uppercase tracking-wider flex items-center gap-2">
                      <SparklesIcon className="w-3 h-3" /> AI Improved
                    </span>
                    <p className="text-foreground font-medium text-sm leading-relaxed">{item.suggested}</p>
                  </div>
                  
                  <Button 
                    size="sm" 
                    className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-background hover:bg-secondary text-foreground shadow-sm border border-border"
                    onClick={() => handleCopy(item.suggested)}
                  >
                    <Copy className="w-3 h-3 mr-2" /> Copy
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
      </main>
    </div>
  );
}

function SparklesIcon({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      stroke="none"
    >
      <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  );
}
