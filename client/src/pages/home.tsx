import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { GameCard } from "@/components/game-card";
import { DepositModal } from "@/components/deposit-modal";
import { SlotMachine } from "@/components/slot-machine";
import { DiceGame } from "@/components/dice-game";
import { RouletteGame } from "@/components/roulette-game";
import { Dices, Target, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { InsertTransaction } from "@shared/schema";

export default function Home() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [depositOpen, setDepositOpen] = useState(false);
  const [slotOpen, setSlotOpen] = useState(false);
  const [diceOpen, setDiceOpen] = useState(false);
  const [rouletteOpen, setRouletteOpen] = useState(false);

  const { data: user } = useQuery({
    queryKey: ["/api/user"],
  });

  const { data: wallet } = useQuery({
    queryKey: ["/api/wallet"],
    enabled: !!user,
  });

  const depositMutation = useMutation({
    mutationFn: async (data: Omit<InsertTransaction, "userId">) => {
      return await apiRequest("POST", "/api/transactions", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      toast({
        title: "Deposit Request Submitted",
        description: "Your deposit request has been submitted for admin approval.",
      });
      setDepositOpen(false);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit deposit request",
        variant: "destructive",
      });
    },
  });

  const handleLogout = async () => {
    await apiRequest("POST", "/api/logout", {});
    queryClient.clear();
    window.location.reload();
  };

  const handleDeposit = async (data: Omit<InsertTransaction, "userId">) => {
    await depositMutation.mutateAsync(data);
  };

  const games = [
    {
      title: "Slot Machine",
      description: "Match 3 symbols to win big multipliers up to 20x!",
      icon: <Sparkles className="w-24 h-24" />,
      onPlay: () => user ? setSlotOpen(true) : setLocation("/login"),
    },
    {
      title: "Dice Game",
      description: "Roll 7 or higher to double your money!",
      icon: <Dices className="w-24 h-24" />,
      onPlay: () => user ? setDiceOpen(true) : setLocation("/login"),
    },
    {
      title: "Roulette",
      description: "Bet on red, black, or green for up to 14x returns!",
      icon: <Target className="w-24 h-24" />,
      onPlay: () => user ? setRouletteOpen(true) : setLocation("/login"),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header
        user={user ? {
          username: user.username,
          balance: wallet?.balance || "0.00"
        } : undefined}
        onDeposit={() => setDepositOpen(true)}
        onLogout={handleLogout}
      />

      <main className="container px-4 py-8">
        <section className="relative overflow-hidden rounded-lg mb-12 bg-gradient-to-br from-primary/20 via-background to-gold/20 border border-border">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,215,0,0.1),transparent)]" />
          <div className="relative px-8 py-16 text-center">
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-4 gradient-text-primary-gold" data-testid="text-hero-title">
              WELCOME TO CASINO
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Play exciting games and win real money!
            </p>
            {!user && (
              <div className="flex gap-4 justify-center flex-wrap">
                <Button
                  size="lg"
                  onClick={() => setLocation("/register")}
                  className="gradient-primary-gold text-white font-display font-bold text-lg px-8"
                  data-testid="button-hero-register"
                >
                  GET STARTED
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setLocation("/login")}
                  className="font-semibold"
                  data-testid="button-hero-login"
                >
                  LOGIN
                </Button>
              </div>
            )}
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-8 text-center">
            Featured Games
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game) => (
              <GameCard key={game.title} {...game} />
            ))}
          </div>
        </section>

        {user && (
          <section className="mt-12 p-8 rounded-lg bg-card border border-card-border text-center">
            <h3 className="font-display text-2xl font-bold mb-4">Ready to Play?</h3>
            <p className="text-muted-foreground mb-6">
              Deposit funds to start playing and winning!
            </p>
            <Button
              size="lg"
              onClick={() => setDepositOpen(true)}
              className="gradient-primary-gold text-white font-display font-bold text-lg"
              data-testid="button-cta-deposit"
            >
              Deposit Now
            </Button>
          </section>
        )}
      </main>

      {user && (
        <>
          <DepositModal
            open={depositOpen}
            onOpenChange={setDepositOpen}
            onSubmit={handleDeposit}
            isPending={depositMutation.isPending}
          />
          <SlotMachine
            open={slotOpen}
            onOpenChange={setSlotOpen}
            balance={parseFloat(wallet?.balance || "0")}
          />
          <DiceGame
            open={diceOpen}
            onOpenChange={setDiceOpen}
            balance={parseFloat(wallet?.balance || "0")}
          />
          <RouletteGame
            open={rouletteOpen}
            onOpenChange={setRouletteOpen}
            balance={parseFloat(wallet?.balance || "0")}
          />
        </>
      )}
    </div>
  );
}
