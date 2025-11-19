import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Brain, Users, BarChart3, Scale, Cpu, ClipboardCheck, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { PaymentDialog } from "@/components/payment-dialog";

export default function Home() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto">
        <div className="flex flex-col">
          <div className="flex items-center gap-2 font-serif text-2xl font-bold text-primary">
            <Brain className="h-8 w-8" />
            <span>Twinpeakin</span>
          </div>
          <span className="text-xs text-muted-foreground font-medium tracking-wide pl-10">created by Connor belanger</span>
        </div>
        <div className="flex gap-4">
          <Link href="/dashboard">
            <Button variant="ghost">Analytics</Button>
          </Link>
          <Link href="/assessment">
            <Button>Take Quiz</Button>
          </Link>
          <PaymentDialog 
            trigger={
              <Button variant="outline" className="hidden sm:flex border-indigo-200 text-indigo-700 hover:bg-indigo-50 hover:text-indigo-800">
                <Sparkles className="mr-2 h-4 w-4" /> Go Pro
              </Button>
            }
          />
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pt-12 pb-24">
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="text-center max-w-3xl mx-auto mb-24"
        >
          <motion.h1 variants={item} className="font-serif text-5xl md:text-7xl font-medium tracking-tight mb-6 leading-tight">
            Understand yourself. <br/>
            <span className="text-primary">Understand others.</span>
          </motion.h1>
          <motion.p variants={item} className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Explore the 16 personality types, compare traits, and discover insights powered by our advanced analytics engine.
          </motion.p>
          <motion.div variants={item} className="flex gap-4 justify-center">
            <Link href="/assessment">
              <Button size="lg" className="rounded-full px-8 h-12 text-base">
                Take Assessment <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/compare">
              <Button size="lg" variant="outline" className="rounded-full px-8 h-12 text-base">
                Compare Types
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
          <Link href="/assessment">
            <motion.div 
              whileHover={{ y: -5 }}
              className="cursor-pointer"
            >
              <Card className="h-full glass-card hover:border-primary/50 transition-colors bg-primary/5">
                <CardHeader>
                  <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center mb-4 text-primary">
                    <ClipboardCheck className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-serif text-lg">Assessment</CardTitle>
                  <CardDescription>
                    Discover your type with our 20-question quiz.
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          </Link>

          <Link href="/types">
            <motion.div 
              whileHover={{ y: -5 }}
              className="cursor-pointer"
            >
              <Card className="h-full glass-card hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                    <Users className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-serif text-lg">Library</CardTitle>
                  <CardDescription>
                    Detailed breakdowns of all 16 types.
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          </Link>

          <Link href="/compare">
            <motion.div 
              whileHover={{ y: -5 }}
              className="cursor-pointer"
            >
              <Card className="h-full glass-card hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 rounded-2xl bg-chart-2/10 flex items-center justify-center mb-4 text-chart-2">
                    <Scale className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-serif text-lg">Compare</CardTitle>
                  <CardDescription>
                    See how different personalities interact.
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          </Link>

          <Link href="/dashboard">
            <motion.div 
              whileHover={{ y: -5 }}
              className="cursor-pointer"
            >
              <Card className="h-full glass-card hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 rounded-2xl bg-chart-4/10 flex items-center justify-center mb-4 text-chart-4">
                    <BarChart3 className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-serif text-lg">Analytics</CardTitle>
                  <CardDescription>
                    Real-time tracking of engagement.
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          </Link>

          <Link href="/runtime">
            <motion.div 
              whileHover={{ y: -5 }}
              className="cursor-pointer"
            >
              <Card className="h-full glass-card hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 rounded-2xl bg-destructive/10 flex items-center justify-center mb-4 text-destructive">
                    <Cpu className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-serif text-lg">OS Runtime</CardTitle>
                  <CardDescription>
                    Monitor Identity & Neuro states.
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          </Link>
        </div>

        <footer className="mt-24 text-center text-muted-foreground text-sm">
          <p>Twinpeakin by Connor Belanger</p>
        </footer>
      </main>
    </div>
  );
}
