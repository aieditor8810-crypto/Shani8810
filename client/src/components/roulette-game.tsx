import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

interface RouletteGameProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  balance: number;
}

const colors = ["red", "black", "green"] as const;
const numbers = Array.from({ length: 37 }, (_, i) => i);

export function RouletteGame({ open, onOpenChange, balance }: RouletteGameProps) {
  const [bet, setBet] = useState([100]);
  const [selectedColor, setSelectedColor] = useState<typeof colors[number] | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<{ number: number; color: typeof colors[number] } | null>(null);
  const [lastWin, setLastWin] = useState<number | null>(null);

  const getNumberColor = (num: number): typeof colors[number] => {
    if (num === 0) return "green";
    return num % 2 === 0 ? "black" : "red";
  };

  const spin = () => {
    if (!selectedColor || bet[0] > balance) return;
    
    setSpinning(true);
    setLastWin(null);

    setTimeout(() => {
      const winningNumber = Math.floor(Math.random() * 37);
      const winningColor = getNumberColor(winningNumber);
      
      setResult({ number: winningNumber, color: winningColor });
      setSpinning(false);

      if (winningColor === selectedColor) {
        const multiplier = selectedColor === "green" ? 14 : 2;
        const winAmount = bet[0] * multiplier;
        setLastWin(winAmount);
      }
    }, 3000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-3xl gradient-text-primary-gold text-center">
            ROULETTE
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <Card className="p-8 bg-gradient-to-br from-card to-accent/20">
            <div className="flex items-center justify-center mb-6">
              <div className={`w-40 h-40 rounded-full border-8 border-gold flex items-center justify-center ${
                spinning ? "animate-spin" : ""
              } ${
                result?.color === "red" ? "bg-red-500" :
                result?.color === "black" ? "bg-black" :
                result?.color === "green" ? "bg-green-500" :
                "bg-gradient-to-br from-red-500 via-black to-green-500"
              }`}>
                <span className="font-display text-6xl text-white font-bold">
                  {result !== null ? result.number : "?"}
                </span>
              </div>
            </div>

            {lastWin !== null && (
              <div className="text-center mb-4 animate-pulse">
                <p className="font-display text-4xl text-gold font-bold">
                  WIN: {lastWin} PKR!
                </p>
              </div>
            )}

            {result !== null && lastWin === null && !spinning && (
              <div className="text-center mb-4">
                <p className="text-xl text-destructive font-semibold">
                  Lost {bet[0]} PKR
                </p>
              </div>
            )}
          </Card>

          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium mb-3">Choose Color</p>
              <div className="grid grid-cols-3 gap-3">
                <Button
                  variant={selectedColor === "red" ? "default" : "outline"}
                  onClick={() => setSelectedColor("red")}
                  disabled={spinning}
                  className={`${selectedColor === "red" ? "bg-red-600 hover:bg-red-700" : ""}`}
                  data-testid="button-bet-red"
                >
                  Red (2x)
                </Button>
                <Button
                  variant={selectedColor === "black" ? "default" : "outline"}
                  onClick={() => setSelectedColor("black")}
                  disabled={spinning}
                  className={`${selectedColor === "black" ? "bg-black hover:bg-gray-900" : ""}`}
                  data-testid="button-bet-black"
                >
                  Black (2x)
                </Button>
                <Button
                  variant={selectedColor === "green" ? "default" : "outline"}
                  onClick={() => setSelectedColor("green")}
                  disabled={spinning}
                  className={`${selectedColor === "green" ? "bg-green-600 hover:bg-green-700" : ""}`}
                  data-testid="button-bet-green"
                >
                  Green (14x)
                </Button>
              </div>
            </div>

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
                data-testid="slider-roulette-bet"
              />
            </div>

            <Button
              onClick={spin}
              disabled={spinning || !selectedColor || bet[0] > balance}
              className="w-full gradient-primary-gold text-white font-display font-bold text-xl py-6"
              data-testid="button-spin-roulette"
            >
              {spinning ? "SPINNING..." : "SPIN"}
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
