import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

interface GameCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onPlay: () => void;
}

export function GameCard({ title, description, icon, onPlay }: GameCardProps) {
  return (
    <Card className="group overflow-hidden hover-elevate transition-all duration-300 cursor-pointer border-card-border">
      <div className="relative aspect-video bg-gradient-to-br from-card to-accent/30 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="relative z-10 text-gold transform transition-transform group-hover:scale-110 duration-300">
          {icon}
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
          <Button
            size="lg"
            onClick={onPlay}
            className="gradient-primary-gold text-white font-display font-bold text-lg shadow-xl"
            data-testid={`button-play-${title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <Play className="mr-2 h-5 w-5" />
            PLAY NOW
          </Button>
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display font-bold text-2xl mb-2 gradient-text-primary-gold" data-testid={`text-game-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {title}
        </h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </Card>
  );
}
