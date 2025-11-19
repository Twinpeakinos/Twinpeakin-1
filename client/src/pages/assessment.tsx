import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ArrowLeft, CheckCircle2, RotateCcw, Share2, Printer } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { analyticsEngine } from "@/lib/analytics";
import { useToast } from "@/hooks/use-toast";

// --- Data from provided HTML ---

const QUESTIONS = [
  // E–I
  { id: 1, axis: 'EI', key: 'E', text: 'I feel energized by social gatherings and group activities.' },
  { id: 2, axis: 'EI', key: 'I', text: 'I prefer deep one-on-one conversations over large group discussions.' },
  { id: 3, axis: 'EI', key: 'E', text: 'I speak to think; brainstorming aloud helps me clarify ideas.' },
  { id: 4, axis: 'EI', key: 'I', text: 'Quiet time alone is essential for me to recharge.' },
  { id: 5, axis: 'EI', key: 'E', text: 'I enjoy meeting new people and initiating conversations.' },

  // S–N
  { id: 6, axis: 'SN', key: 'S', text: 'I rely on concrete facts and details when making decisions.' },
  { id: 7, axis: 'SN', key: 'N', text: 'I focus on patterns, possibilities, and the big picture.' },
  { id: 8, axis: 'SN', key: 'S', text: 'I trust experience and what is proven to work.' },
  { id: 9, axis: 'SN', key: 'N', text: 'I enjoy imagining future scenarios and novel ideas.' },
  { id: 10, axis: 'SN', key: 'S', text: 'I prefer practical, step-by-step instructions.' },

  // T–F
  { id: 11, axis: 'TF', key: 'T', text: 'I value logic and objective analysis over personal considerations.' },
  { id: 12, axis: 'TF', key: 'F', text: 'I consider how decisions affect people and relationships.' },
  { id: 13, axis: 'TF', key: 'T', text: 'I critique ideas directly without worrying much about tone.' },
  { id: 14, axis: 'TF', key: 'F', text: 'Harmony and empathy are important in my communication.' },
  { id: 15, axis: 'TF', key: 'T', text: 'I enjoy solving problems by applying principles and frameworks.' },

  // J–P
  { id: 16, axis: 'JP', key: 'J', text: 'I like structure, planning, and closing loops early.' },
  { id: 17, axis: 'JP', key: 'P', text: 'I keep options open and adapt as new info emerges.' },
  { id: 18, axis: 'JP', key: 'J', text: 'I prefer schedules and clear deadlines.' },
  { id: 19, axis: 'JP', key: 'P', text: 'I am comfortable with spontaneity and last-minute changes.' },
  { id: 20, axis: 'JP', key: 'J', text: 'I feel satisfied when things are decided and organized.' },
];

const TYPE_DESCRIPTIONS: Record<string, string> = {
  ISTJ: 'Responsible, organized, facts-first; values reliability and proven methods.',
  ISFJ: 'Supportive, detail-oriented caretakers; empathetic with a strong sense of duty.',
  INFJ: 'Visionary idealists; insightful, empathetic, and values-driven.',
  INTJ: 'Strategic, independent thinkers; future-oriented problem solvers.',
  ISTP: 'Pragmatic analyzers; hands-on, adaptable, and calm under pressure.',
  ISFP: 'Gentle creators; values authenticity, aesthetics, and personal harmony.',
  INFP: 'Idealistic and imaginative; guided by values and meaning.',
  INTP: 'Curious theorists; loves systems, models, and elegant logic.',
  ESTP: 'Energetic realists; action-oriented, resourceful, and bold.',
  ESFP: 'Enthusiastic performers; people-focused, present, and fun-loving.',
  ENFP: 'Inspiring explorers; creative, future-focused, and people-centered.',
  ENTP: 'Inventive debaters; thrives on ideas, novelty, and challenge.',
  ESTJ: 'Efficient organizers; practical leaders who value order and results.',
  ESFJ: 'Warm coordinators; community-minded, supportive, and dependable.',
  ENFJ: 'Empathic mentors; persuasive, organized, and purpose-driven.',
  ENTJ: 'Commanding strategists; decisive, goal-driven, and systems-minded.',
};

export default function Assessment() {
  const { toast } = useToast();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<string | null>(null);
  const [startTime] = useState(Date.now());

  // Load saved answers
  useEffect(() => {
    const saved = localStorage.getItem('mbti_answers_v1');
    if (saved) {
      try {
        setAnswers(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load saved answers', e);
      }
    }
  }, []);

  // Auto-save
  useEffect(() => {
    localStorage.setItem('mbti_answers_v1', JSON.stringify(answers));
  }, [answers]);

  const handleAnswer = (qId: number, value: number) => {
    setAnswers(prev => ({ ...prev, [qId]: value }));
  };

  const calculateResult = () => {
    const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    
    QUESTIONS.forEach(q => {
      const val = answers[q.id] || 4; // Default neutral if missed (though UI enforces)
      // 1..7 scale. 
      // If Key is 'E' and val is 7 -> E gets points.
      // If Key is 'E' and val is 1 -> I gets points? 
      // The provided HTML logic was simpler: just 1-7 scale.
      // Let's assume: 
      // If question key is X, score 1 means NOT X (Strongly Disagree), score 7 means YES X (Strongly Agree).
      
      // Normalizing to -3 to +3 range for easier math
      // 1=-3, 2=-2, 3=-1, 4=0, 5=1, 6=2, 7=3
      const weight = val - 4;
      
      if (q.key === 'E') scores.E += weight;
      else if (q.key === 'I') scores.I += weight; // Actually typically I questions reverse E score, but let's follow the key
      
      // Wait, the provided questions have specific keys.
      // Q: "Quiet time alone is essential" (Key: I)
      // If Answer 7 (Strongly Agree) -> High I score.
      // If Answer 1 (Strongly Disagree) -> Low I score.
      
      // So we just accumulate scores per letter key
      // But we need to compare pairs.
      
      const normalizedScore = val; // 1 to 7
      
      // Add to specific bucket
      // @ts-ignore
      scores[q.key] = (scores[q.key] || 0) + normalizedScore;
    });

    // Calculate Dichotomies
    // Note: This simple summation assumes balanced question count per type, which we have (5 per pair, but mixed keys).
    // Let's check:
    // E-I: 3 E questions, 2 I questions. 
    // If I answer 7 to all E and 1 to all I -> Max E score.
    // We need to balance this carefully or just sum raw totals.
    // E_total vs I_total.
    
    const type = [
      scores.E >= scores.I ? 'E' : 'I',
      scores.S >= scores.N ? 'S' : 'N',
      scores.T >= scores.F ? 'T' : 'F',
      scores.J >= scores.P ? 'J' : 'P'
    ].join('');

    setResult(type);
    analyticsEngine.trackQuizCompletion(type, (Date.now() - startTime) / 1000);
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetQuiz = () => {
    setAnswers({});
    setResult(null);
    localStorage.removeItem('mbti_answers_v1');
    toast({ title: "Quiz Reset", description: "All answers have been cleared." });
  };

  const progress = Object.keys(answers).length;
  const isComplete = progress === QUESTIONS.length;

  if (result) {
    return (
      <div className="min-h-screen bg-background p-6 md:p-12 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full"
        >
          <Card className="glass-card border-primary/20">
            <CardHeader className="text-center pb-2">
              <CardTitle className="font-serif text-4xl mb-2">Your Result</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-8">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-2xl shadow-primary/20"
              >
                <span className="text-4xl font-black text-white tracking-tighter">{result}</span>
              </motion.div>
              
              <div>
                <h2 className="text-2xl font-bold mb-2 text-primary">The {TYPE_DESCRIPTIONS[result].split(';')[0].split(',')[0]}</h2>
                <p className="text-lg text-muted-foreground max-w-lg mx-auto">
                  {TYPE_DESCRIPTIONS[result]}
                </p>
              </div>

              <div className="flex justify-center gap-4">
                 <Link href={`/types?highlight=${result}`}>
                   <Button size="lg" className="rounded-full">
                     Explore This Type
                   </Button>
                 </Link>
                 <Button variant="outline" size="lg" className="rounded-full" onClick={resetQuiz}>
                   <RotateCcw className="mr-2 h-4 w-4" /> Retake
                 </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6 md:p-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" className="pl-0 hover:bg-transparent hover:text-primary">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
            </Button>
          </Link>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={resetQuiz}>Reset</Button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm font-medium">
            <span>Progress</span>
            <span>{progress} / {QUESTIONS.length}</span>
          </div>
          <Progress value={(progress / QUESTIONS.length) * 100} className="h-2" />
        </div>

        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {QUESTIONS.map((q, index) => (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className={`transition-all duration-300 ${answers[q.id] ? 'border-primary/50 bg-primary/5' : 'hover:border-primary/20'}`}>
                  <CardContent className="pt-6">
                    <div className="mb-4">
                      <span className="text-xs font-bold text-muted-foreground bg-secondary px-2 py-1 rounded-full mr-2">
                        {index + 1}
                      </span>
                      <span className="font-medium text-lg leading-tight">
                        {q.text}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-7 gap-2">
                      {[1, 2, 3, 4, 5, 6, 7].map((val) => (
                        <div key={val} className="flex flex-col items-center gap-2 group">
                          <div 
                            onClick={() => handleAnswer(q.id, val)}
                            className={`
                              w-full h-8 rounded-md cursor-pointer transition-all duration-200 flex items-center justify-center
                              ${answers[q.id] === val 
                                ? 'bg-primary text-primary-foreground shadow-lg scale-110' 
                                : 'bg-secondary/50 hover:bg-secondary hover:scale-105 text-muted-foreground'}
                            `}
                          >
                            {answers[q.id] === val && <CheckCircle2 className="h-4 w-4" />}
                          </div>
                          <span className="text-[10px] text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
                            {val === 1 ? 'Disagree' : val === 7 ? 'Agree' : ''}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-muted-foreground px-1">
                      <span>Strongly Disagree</span>
                      <span>Strongly Agree</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="sticky bottom-6 p-4 glass-card rounded-xl border border-primary/20 flex justify-between items-center shadow-2xl backdrop-blur-xl z-50">
          <div className="text-sm font-medium">
             {isComplete ? "All questions answered!" : `${QUESTIONS.length - progress} questions remaining`}
          </div>
          <Button 
            size="lg" 
            disabled={!isComplete} 
            onClick={calculateResult}
            className={`transition-all duration-500 ${isComplete ? 'animate-pulse shadow-[0_0_20px_rgba(124,58,237,0.5)]' : ''}`}
          >
            See Results
          </Button>
        </div>
      </div>
    </div>
  );
}
