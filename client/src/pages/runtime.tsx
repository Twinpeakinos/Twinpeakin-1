import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Activity, Flame, Brain, Zap, ShieldCheck, GitMerge } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CommandTerminal } from "@/components/command-terminal";

// --- TwinPeakingOS Spec Data ---

const IDENTITY_SPEC = {
  pronoun: "We",
  evolution_path: "Two Mountains → One Peak",
  values: ["Truth", "Loyalty", "Precision", "Purpose"],
  credo: "No self-deception. No sloppiness. No wasted motion."
};

const THERMAL_MAP = [
  { level: "Calm", desc: "Breathing full; measured", action: "No intervention", color: "bg-emerald-500" },
  { level: "Tense", desc: "Micro-clench; urgency", action: "@mirror", color: "bg-yellow-500" },
  { level: "Tight", desc: "Pressure; narrowed focus", action: "@mirror → @align", color: "bg-orange-500" },
  { level: "Burning", desc: "Hot face; tunnel vision", action: "@inspect identity", color: "bg-red-500" },
  { level: "Rupture", desc: "Overwhelm; collapse", action: "CRISIS PROTOCOL", color: "bg-red-700 animate-pulse" },
];

const MODES = {
  "Field Mode": { 
    purpose: "Strategy, Precision, Execution", 
    tone: "Directive, Calm Authority",
    traits: ["Decisive", "Structured", "Goal-Locked"]
  },
  "Home Mode": { 
    purpose: "Decompression, Integration", 
    tone: "Grounded, Gentle",
    traits: ["Reflective", "Somatic Awareness"]
  },
  "Fusion Mode": { 
    purpose: "Unified Action", 
    tone: "Centered, Clean",
    traits: ["Wide-Perception", "Internally Calm"]
  }
};

export default function SystemRuntime() {
  // Thermal State Simulation
  const [thermalLevel, setThermalLevel] = useState(0); // 0-4 index
  const [thermalValue, setThermalValue] = useState(15); // 0-100
  
  useEffect(() => {
    const interval = setInterval(() => {
      setThermalValue(prev => {
        const change = (Math.random() - 0.45) * 5; // Slight upward drift tendency
        const newValue = Math.min(100, Math.max(0, prev + change));
        
        // Map value to level index
        if (newValue < 30) setThermalLevel(0);
        else if (newValue < 50) setThermalLevel(1);
        else if (newValue < 70) setThermalLevel(2);
        else if (newValue < 90) setThermalLevel(3);
        else setThermalLevel(4);
        
        return newValue;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const currentThermalState = THERMAL_MAP[thermalLevel];

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 font-mono">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="outline" size="icon" className="rounded-full">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
                <Activity className="h-6 w-6 md:h-8 md:w-8 text-primary" />
                Twinpeakin <span className="text-muted-foreground text-lg font-normal">OS Runtime</span>
              </h1>
              <p className="text-muted-foreground text-xs md:text-sm">Unified Internal Operating System by Connor Belanger</p>
            </div>
          </div>
          <Badge variant={thermalLevel >= 3 ? "destructive" : "outline"} className="text-sm md:text-lg px-4 py-1">
            System: {thermalLevel >= 3 ? "ALERT" : "ONLINE"}
          </Badge>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column: Thermal & Identity */}
          <div className="space-y-6 lg:col-span-1">
            {/* Thermal Map */}
            <Card className={`glass-card border-t-4 ${thermalLevel >= 3 ? 'border-t-red-500' : 'border-t-emerald-500'}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Flame className={`h-5 w-5 ${thermalLevel >= 3 ? 'text-red-500' : 'text-emerald-500'}`} />
                  Thermal Map
                </CardTitle>
                <CardDescription>Emotional/Somatic Stress Load</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex justify-center py-4">
                   <div className={`text-4xl font-black ${thermalLevel >= 3 ? 'text-red-500' : 'text-foreground'}`}>
                     {thermalValue.toFixed(0)}%
                   </div>
                </div>
                
                <div className="space-y-1">
                  <div className="flex justify-between text-sm font-bold">
                    <span>{currentThermalState.level}</span>
                    <span className="text-muted-foreground text-xs uppercase">Current State</span>
                  </div>
                  <Progress value={thermalValue} className={`h-3 ${thermalLevel >= 3 ? '[&>div]:bg-red-500' : '[&>div]:bg-emerald-500'}`} />
                  <p className="text-xs text-muted-foreground mt-2">{currentThermalState.desc}</p>
                </div>

                <div className="p-3 bg-secondary/30 rounded border border-primary/10">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Recommended Protocol</div>
                  <div className="font-bold text-primary">{currentThermalState.action}</div>
                </div>
              </CardContent>
            </Card>

            {/* Identity Spec */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  Identity Layer
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                 <div className="grid grid-cols-2 gap-2">
                   <div className="p-2 bg-secondary/20 rounded">
                     <div className="text-xs text-muted-foreground">Pronoun</div>
                     <div className="font-bold">{IDENTITY_SPEC.pronoun}</div>
                   </div>
                   <div className="p-2 bg-secondary/20 rounded">
                     <div className="text-xs text-muted-foreground">Evolution</div>
                     <div className="font-bold text-xs">{IDENTITY_SPEC.evolution_path}</div>
                   </div>
                 </div>
                 
                 <div>
                   <div className="text-xs text-muted-foreground mb-1">Core Values</div>
                   <div className="flex flex-wrap gap-1">
                     {IDENTITY_SPEC.values.map(v => (
                       <Badge key={v} variant="secondary" className="text-xs">{v}</Badge>
                     ))}
                   </div>
                 </div>

                 <div className="p-3 bg-primary/5 rounded border border-primary/10 italic text-xs">
                   "{IDENTITY_SPEC.credo}"
                 </div>
              </CardContent>
            </Card>
          </div>

          {/* Middle & Right: Terminal & Modes */}
          <div className="lg:col-span-2 space-y-6">
             {/* Command Interface */}
             <div className="h-[400px]">
                <CommandTerminal />
             </div>

             {/* Modes Grid */}
             <div className="grid md:grid-cols-3 gap-4">
               {Object.entries(MODES).map(([name, data]) => (
                 <Card key={name} className="glass-card hover:bg-secondary/10 transition-colors cursor-pointer group">
                   <CardHeader className="p-4 pb-2">
                     <CardTitle className="text-sm font-bold group-hover:text-primary transition-colors">{name}</CardTitle>
                   </CardHeader>
                   <CardContent className="p-4 pt-0 space-y-2">
                     <div className="text-xs text-muted-foreground h-10">{data.purpose}</div>
                     <div className="flex flex-wrap gap-1">
                        {data.traits.map(t => (
                          <span key={t} className="text-[10px] px-1.5 py-0.5 bg-secondary rounded text-secondary-foreground">
                            {t}
                          </span>
                        ))}
                     </div>
                   </CardContent>
                 </Card>
               ))}
             </div>

             {/* Quick Reference */}
             <Card className="glass-card bg-gradient-to-r from-primary/5 to-transparent border-primary/10">
               <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-primary/10 rounded-full text-primary">
                      <GitMerge className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">Discipline Loop (DMA)</div>
                      <div className="text-xs text-muted-foreground">@mirror → @align → @execute</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-right">
                     <div>
                      <div className="font-bold text-sm">Emergency Loop</div>
                      <div className="text-xs text-muted-foreground">Crisis → Stabilize → Realign</div>
                    </div>
                    <div className="p-2 bg-destructive/10 rounded-full text-destructive">
                      <Zap className="h-5 w-5" />
                    </div>
                  </div>
               </CardContent>
             </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
