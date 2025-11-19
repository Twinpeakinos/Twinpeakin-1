import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Search, Info } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { analyticsEngine } from "@/lib/analytics";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const PERSONALITY_TYPES = [
  { id: "INTJ", name: "Architect", description: "Imaginative and strategic thinkers, with a plan for everything.", group: "Analysts" },
  { id: "INTP", name: "Logician", description: "Innovative inventors with an unquenchable thirst for knowledge.", group: "Analysts" },
  { id: "ENTJ", name: "Commander", description: "Bold, imaginative and strong-willed leaders, always finding a way.", group: "Analysts" },
  { id: "ENTP", name: "Debater", description: "Smart and curious thinkers who cannot resist an intellectual challenge.", group: "Analysts" },
  { id: "INFJ", name: "Advocate", description: "Quiet and mystical, yet very inspiring and tireless idealists.", group: "Diplomats" },
  { id: "INFP", name: "Mediator", description: "Poetic, kind and altruistic people, always eager to help a good cause.", group: "Diplomats" },
  { id: "ENFJ", name: "Protagonist", description: "Charismatic and inspiring leaders, able to mesmerize their listeners.", group: "Diplomats" },
  { id: "ENFP", name: "Campaigner", description: "Enthusiastic, creative and sociable free spirits, who can always find a reason to smile.", group: "Diplomats" },
  { id: "ISTJ", name: "Logistician", description: "Practical and fact-minded individuals, whose reliability cannot be doubted.", group: "Sentinels" },
  { id: "ISFJ", name: "Defender", description: "Very dedicated and warm protectors, always ready to defend their loved ones.", group: "Sentinels" },
  { id: "ESTJ", name: "Executive", description: "Excellent administrators, unsurpassed at managing things - or people.", group: "Sentinels" },
  { id: "ESFJ", name: "Consul", description: "Extraordinarily caring, social and popular people, always eager to help.", group: "Sentinels" },
  { id: "ISTP", name: "Virtuoso", description: "Bold and practical experimenters, masters of all kinds of tools.", group: "Explorers" },
  { id: "ISFP", name: "Adventurer", description: "Flexible and charming artists, always ready to explore and experience something new.", group: "Explorers" },
  { id: "ESTP", name: "Entrepreneur", description: "Smart, energetic and very perceptive people, who truly enjoy living on the edge.", group: "Explorers" },
  { id: "ESFP", name: "Entertainer", description: "Spontaneous, energetic and enthusiastic people - life is never boring around them.", group: "Explorers" },
];

export default function PersonalityTypes() {
  const [search, setSearch] = useState("");
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<typeof PERSONALITY_TYPES[0] | null>(null);

  const filteredTypes = PERSONALITY_TYPES.filter(type => {
    const matchesSearch = type.name.toLowerCase().includes(search.toLowerCase()) || type.id.toLowerCase().includes(search.toLowerCase());
    const matchesGroup = selectedGroup ? type.group === selectedGroup : true;
    return matchesSearch && matchesGroup;
  });

  const handleTypeClick = (type: typeof PERSONALITY_TYPES[0]) => {
    setSelectedType(type);
    analyticsEngine.trackPersonalityView(type.id, 10); // Mock duration
  };

  const groups = Array.from(new Set(PERSONALITY_TYPES.map(t => t.group)));

  return (
    <div className="min-h-screen bg-background p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="outline" size="icon" className="rounded-full">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="font-serif text-3xl font-bold">Personality Types</h1>
        </div>

        <div className="flex flex-col md:flex-row gap-6 mb-12">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input 
              placeholder="Search types..." 
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            <Button 
              variant={selectedGroup === null ? "default" : "outline"} 
              onClick={() => setSelectedGroup(null)}
              className="rounded-full"
            >
              All
            </Button>
            {groups.map(group => (
              <Button
                key={group}
                variant={selectedGroup === group ? "default" : "outline"}
                onClick={() => setSelectedGroup(group)}
                className="rounded-full"
              >
                {group}
              </Button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filteredTypes.map((type) => (
            <motion.div
              layout
              key={type.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <Dialog>
                <DialogTrigger asChild>
                  <Card 
                    className="h-full cursor-pointer hover:border-primary/50 transition-colors glass-card"
                    onClick={() => handleTypeClick(type)}
                  >
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-4xl font-black text-muted/20 font-serif tracking-tighter">
                          {type.id}
                        </span>
                        <span className="text-xs font-medium px-2 py-1 rounded-full bg-secondary text-secondary-foreground">
                          {type.group}
                        </span>
                      </div>
                      <CardTitle className="font-serif text-xl">{type.name}</CardTitle>
                      <CardDescription className="line-clamp-3">
                        {type.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button variant="ghost" size="sm" className="w-full mt-2 group">
                        View Details
                        <Info className="h-4 w-4 ml-2 group-hover:text-primary transition-colors" />
                      </Button>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle className="text-3xl font-serif">{type.name} ({type.id})</DialogTitle>
                    <DialogDescription className="text-lg pt-2">
                      {type.description}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="mt-4 space-y-4">
                    <div className="p-4 bg-secondary/50 rounded-lg">
                      <h4 className="font-semibold mb-2">Key Traits</h4>
                      <ul className="list-disc pl-4 space-y-1 text-sm text-muted-foreground">
                        <li>Group: {type.group}</li>
                        <li>Strategic and thoughtful</li>
                        <li>Values competence and knowledge</li>
                      </ul>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={() => analyticsEngine.trackFavoriteAction(type.id, 'added')}>
                        Add to Favorites
                      </Button>
                      <Link href="/compare">
                        <Button>Compare</Button>
                      </Link>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
