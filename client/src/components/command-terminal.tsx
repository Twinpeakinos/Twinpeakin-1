import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Terminal, Send } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type CommandLog = {
  id: string;
  type: 'input' | 'output' | 'system';
  text: string;
  timestamp: Date;
};

const COMMAND_RESPONSES: Record<string, string[]> = {
  '@boot': [
    'Initializing Twinpeakin OS...',
    'Identity Layer... ONLINE',
    'Mission Lock... ENGAGED',
    'System Ready. Operator in command.'
  ],
  '@inspect identity': [
    'Running Role Awareness Scan...',
    'Core: resolved_at_runtime',
    'Field: resolved_at_runtime',
    'Fusion State: IN-PROGRESS',
    'Mode Report: Field Mode Active'
  ],
  '@mirror': [
    'Processing Emotional Signal...',
    'Reflection: "Tension detected. Uncertainty in trajectory."',
    'Source: Internal Drift',
    'Status: Validated. No judgment.'
  ],
  '@align': [
    'Converting emotion to direction...',
    'Values: Truth + Purpose',
    'Meaning Lock: ACQUIRED',
    'Guidance: "Precision beats speed. Re-center on the immediate step."'
  ],
  '@execute': [
    'Action Path: CLEARED',
    'Execution Mode: ENGAGED',
    'Moving with precision...'
  ],
  '@fuse': [
    'Synchronizing Dual Awareness...',
    'Inner Signal: LINKED',
    'Field Direction: LINKED',
    'Unified Operator State: ACTIVE'
  ],
  '@run crisis_protocol': [
    '!!! CRISIS PROTOCOL INITIATED !!!',
    'Physio Reset: Triggered (Box Breath 4-4-4-4)',
    'Focus: NARROWED to safe path',
    'All non-essential processes: SUSPENDED'
  ]
};

export function CommandTerminal() {
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<CommandLog[]>([
    { id: 'init', type: 'system', text: 'Twinpeakin OS v1.1 Ready. Waiting for @boot...', timestamp: new Date() }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleCommand = (cmd: string) => {
    if (!cmd.trim()) return;

    // Add user input
    const newLogs: CommandLog[] = [
      ...logs, 
      { id: Math.random().toString(), type: 'input', text: cmd, timestamp: new Date() }
    ];

    // Process command
    const lowerCmd = cmd.toLowerCase();
    let responses: string[] = ['Command not recognized. Try @boot, @mirror, or @align.'];

    // Simple matching logic
    for (const key of Object.keys(COMMAND_RESPONSES)) {
      if (lowerCmd.startsWith(key.toLowerCase())) {
        responses = COMMAND_RESPONSES[key];
        break;
      }
    }

    // Add system response with slight delay simulation
    setTimeout(() => {
      const systemLogs = responses.map(text => ({
        id: Math.random().toString(),
        type: 'system' as const,
        text,
        timestamp: new Date()
      }));
      setLogs(prev => [...prev, ...systemLogs]);
    }, 400);

    setLogs(newLogs);
    setInput("");
  };

  return (
    <Card className="glass-card border-primary/20 h-full flex flex-col font-mono">
      <CardHeader className="py-3 border-b border-primary/10 bg-primary/5">
        <CardTitle className="text-sm flex items-center gap-2">
          <Terminal className="h-4 w-4 text-primary" />
          Command Interface
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 p-0 flex flex-col min-h-[300px]">
        <ScrollArea className="flex-1 p-4" ref={scrollRef}>
          <div className="space-y-2">
            {logs.map((log) => (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                key={log.id} 
                className={`text-sm ${
                  log.type === 'input' ? 'text-primary font-bold' : 
                  log.type === 'system' ? 'text-muted-foreground' : 'text-foreground'
                }`}
              >
                <span className="opacity-30 mr-2">
                  {log.timestamp.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute:'2-digit', second:'2-digit' })}
                </span>
                {log.type === 'input' && '> '}
                {log.text}
              </motion.div>
            ))}
          </div>
        </ScrollArea>
        <div className="p-2 border-t border-primary/10 bg-background/50 backdrop-blur">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleCommand(input); }}
            className="flex gap-2"
          >
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter command (e.g., @mirror)"
              className="font-mono border-primary/20 focus-visible:ring-primary/50"
            />
            <button type="submit" className="p-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}
