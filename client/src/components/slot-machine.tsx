import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Cherry, Gem, Star, Crown, Coins } from "lucide-react";

interface SlotMachineProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  balance: number;
}

const symbols = [
  { icon: Cherry, multiplier: 2, color: "text-red-500" },
  { icon: Gem, multiplier: 3, color: "text-blue-500" },
  { icon: Star, multiplier: 5, color: "text-yellow-500" },
  { icon: Crown, multiplier: 10, color: "text-purple-500" },
  { icon: Coins, multiplier: 20, color: "text-gold" },
];

export function SlotMachine({ open, onOpenChange, balance }: SlotMachineProps) {
  const [bet, setBet] = useState([100]);
  const [spinning, setSpinning] = useState(false);
  const [reels, setReels] = useState([0, 0, 0]);
  const [lastWin, setLastWin] = useState<number | null>(null);

  const spin = () => {
    if (bet[0] > balance) return;
    
    setSpinning(true);
    setLastWin(null);

    const interval = setInterval(() => {
      setReels([
        Math.floor(Math.random() * symbols.length),
        Math.floor(Math.random() * symbols.length),
        Math.floor(Math.random() * symbols.length),
      ]);
    }, 100);

    setTimeout(() => {
      clearInterval(interval);
      const finalReels = [
        Math.floor(Math.random() * symbols.length),
        Math.floor(Math.random() * symbols.length),
        Math.floor(Math.random() * symbols.length),
      ];
      setReels(finalReels);
      setSpinning(false);

      if (finalReels[0] === finalReels[1] && finalReels[1] === finalReels[2]) {
        const winAmount = bet[0] * symbols[finalReels[0]].multiplier;
        setLastWin(winAmount);
      }
    }, 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-3xl gradient-text-primary-gold text-center">
            SLOT MACHINE
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <Card className="p-8 bg-gradient-to-br from-card to-accent/20">
            <div className="grid grid-cols-3 gap-4 mb-6">
              {reels.map((reelIndex, i) => {
                const Symbol = symbols[reelIndex].icon;
                return (
                  <div
                    key={i}
                    className={`aspect-square rounded-lg bg-background/50 backdrop-blur flex items-center justify-center border-2 border-gold/30 ${
                      spinning ? "animate-pulse" : ""
                    }`}
                  >
                    <Symbol className={`w-20 h-20 ${symbols[reelIndex].color}`} />
                  </div>
                );
              })}
            </div>

            {lastWin !== null && (
              <div className="text-center mb-4 animate-pulse">
                <p className="font-display text-4xl text-gold font-bold">
                  WIN: {lastWin} PKR!
                </p>
              </div>
            )}
          </Card>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Bet Amount</span>
                <span className="font-display font-bold text-gold">{bet[0]} PKR</span>
              </div>
              <Slider
                value={bet}
                onValueChange={setBet}
                min={10}
                max={Math.min(1000, balance)}
                step={10}
                disabled={spinning}
                data-testid="slider-bet"
              />
            </div>

            <Button
              onClick={spin}
              disabled={spinning || bet[0] > balance}
              className="w-full gradient-primary-gold text-white font-display font-bold text-xl py-6"
              data-testid="button-spin"
            >
              {spinning ? "SPINNING..." : "SPIN"}
            </Button>

            <div className="text-center text-sm text-muted-foreground">
              Balance: {balance} PKR
            </div>
          </div>

          <div className="grid grid-cols-5 gap-2 pt-4 border-t">
            {symbols.map((symbol, i) => (
              <div key={i} className="text-center">
                <symbol.icon className={`w-8 h-8 mx-auto mb-1 ${symbol.color}`} />
                <p className="text-xs font-bold">{symbol.multiplier}x</p>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
