import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowLeftToLine, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { analyticsEngine } from "@/lib/analytics";
import { apiClient } from "@/lib/api";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";

const TYPES = [
  "INTJ", "INTP", "ENTJ", "ENTP",
  "INFJ", "INFP", "ENFJ", "ENFP",
  "ISTJ", "ISFJ", "ESTJ", "ESFJ",
  "ISTP", "ISFP", "ESTP", "ESFP"
];

export default function Compare() {
  const [type1, setType1] = useState<string>("");
  const [type2, setType2] = useState<string>("");
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCompare = async () => {
    if (!type1 || !type2) return;

    setLoading(true);
    analyticsEngine.trackComparison(type1, type2);
    
    try {
      const prompt = `Compare the MBTI personality types ${type1} and ${type2}. Highlight their compatibility, potential conflicts, and communication styles in 3 short paragraphs.`;
      const result = await apiClient.generateResponseWithCustomPrompt(prompt, `compare_${type1}_${type2}`);
      setAnalysis(result);
    } catch (e) {
      console.error(e);
      setAnalysis("Could not generate analysis. Please try again.");
      analyticsEngine.trackError("api_error", "Failed to generate comparison");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-6 md:p-12">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="outline" size="icon" className="rounded-full">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="font-serif text-3xl font-bold">Compare Personalities</h1>
        </div>

        <Card className="glass-card mb-8">
          <CardContent className="pt-6">
            <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-center">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Person A</label>
                <Select onValueChange={setType1} value={type1}>
                  <SelectTrigger className="h-14 text-lg font-serif">
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent>
                    {TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-center">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                  <ArrowLeftToLine className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Person B</label>
                <Select onValueChange={setType2} value={type2}>
                  <SelectTrigger className="h-14 text-lg font-serif">
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent>
                    {TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button 
              className="w-full mt-8 h-12 text-lg" 
              disabled={!type1 || !type2 || loading}
              onClick={handleCompare}
            >
              {loading ? (
                <span className="animate-pulse">Analyzing...</span>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" /> Analyze Compatibility
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <AnimatePresence>
          {analysis && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card className="border-primary/20 bg-primary/5">
                <CardHeader>
                  <CardTitle className="font-serif text-xl flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    AI Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose dark:prose-invert">
                  <p className="text-lg leading-relaxed whitespace-pre-wrap">
                    {analysis}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
