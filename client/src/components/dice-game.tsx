import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

interface DiceGameProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  balance: number;
}

export function DiceGame({ open, onOpenChange, balance }: DiceGameProps) {
  const [bet, setBet] = useState([100]);
  const [rolling, setRolling] = useState(false);
  const [dice, setDice] = useState([1, 1]);
  const [lastResult, setLastResult] = useState<{ total: number; win: boolean; amount: number } | null>(null);

  const rollDice = () => {
    if (bet[0] > balance) return;
    
    setRolling(true);
    setLastResult(null);

    const interval = setInterval(() => {
      setDice([
        Math.floor(Math.random() * 6) + 1,
        Math.floor(Math.random() * 6) + 1,
      ]);
    }, 100);

    setTimeout(() => {
      clearInterval(interval);
      const finalDice = [
        Math.floor(Math.random() * 6) + 1,
        Math.floor(Math.random() * 6) + 1,
      ];
      setDice(finalDice);
      setRolling(false);

      const total = finalDice[0] + finalDice[1];
      const win = total >= 7;
      const amount = win ? bet[0] * 2 : 0;
      
      setLastResult({ total, win, amount });
    }, 1500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-3xl gradient-text-primary-gold text-center">
            DICE GAME
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <Card className="p-8 bg-gradient-to-br from-card to-accent/20">
            <div className="grid grid-cols-2 gap-6 mb-6">
              {dice.map((value, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-lg bg-background/50 backdrop-blur flex items-center justify-center border-2 border-gold/30 ${
                    rolling ? "animate-spin" : ""
                  }`}
                >
                  <span className="font-display text-8xl text-gold font-bold">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            {lastResult !== null && (
              <div className="text-center space-y-2">
                <p className="text-2xl font-semibold">
                  Total: <span className="text-gold font-display">{lastResult.total}</span>
                </p>
                {lastResult.win ? (
                  <p className="font-display text-4xl text-gold font-bold animate-pulse">
                    WIN: {lastResult.amount} PKR!
                  </p>
                ) : (
                  <p className="text-xl text-destructive font-semibold">
                    Lost {bet[0]} PKR
                  </p>
                )}
              </div>
            )}

            <p className="text-center text-muted-foreground mt-4">
              Roll 7 or higher to win 2x your bet!
            </p>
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
                disabled={rolling}
                data-testid="slider-dice-bet"
              />
            </div>

            <Button
              onClick={rollDice}
              disabled={rolling || bet[0] > balance}
              className="w-full gradient-primary-gold text-white font-display font-bold text-xl py-6"
              data-testid="button-roll"
            >
              {rolling ? "ROLLING..." : "ROLL DICE"}
            </Button>

            <div className="text-center text-sm text-muted-foreground">
              Balance: {balance} PKR
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
