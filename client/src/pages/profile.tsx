import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wallet, Clock, CheckCircle2, XCircle } from "lucide-react";
import { useLocation } from "wouter";
import { format } from "date-fns";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Skeleton } from "@/components/ui/skeleton";

export default function Profile() {
  const [, setLocation] = useLocation();

  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["/api/user"],
  });

  const { data: wallet, isLoading: walletLoading } = useQuery({
    queryKey: ["/api/wallet"],
    enabled: !!user,
  });

  const { data: transactions, isLoading: transactionsLoading } = useQuery<any[]>({
    queryKey: ["/api/transactions"],
    enabled: !!user,
  });

  const handleLogout = async () => {
    await apiRequest("POST", "/api/logout", {});
    queryClient.clear();
    window.location.reload();
  };

  if (userLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header user={undefined} />
        <main className="container px-4 py-8 max-w-4xl">
          <Skeleton className="h-10 w-48 mb-8" />
          <Skeleton className="h-40 w-full mb-8" />
          <Skeleton className="h-64 w-full" />
        </main>
      </div>
    );
  }

  if (!user) {
    setLocation("/login");
    return null;
  }

  const statusConfig = {
    pending: { icon: Clock, color: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20", label: "Pending" },
    approved: { icon: CheckCircle2, color: "bg-green-500/10 text-green-500 border-green-500/20", label: "Approved" },
    rejected: { icon: XCircle, color: "bg-red-500/10 text-red-500 border-red-500/20", label: "Rejected" },
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        user={{
          username: user.username,
          balance: wallet?.balance || "0.00"
        }}
        onDeposit={() => setLocation("/")}
        onLogout={handleLogout}
      />

      <main className="container px-4 py-8 max-w-4xl">
        <h1 className="font-display text-4xl font-bold mb-8">My Wallet</h1>

        <Card className="p-8 mb-8 bg-gradient-to-br from-card to-accent/20 border-card-border">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-primary-gold flex items-center justify-center">
              <Wallet className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-muted-foreground">Current Balance</p>
              {walletLoading ? (
                <Skeleton className="h-12 w-48" />
              ) : (
                <p className="font-display text-5xl font-bold text-gold" data-testid="text-profile-balance">
                  {wallet?.balance || "0.00"} PKR
                </p>
              )}
            </div>
          </div>
        </Card>

        <div>
          <h2 className="font-display text-2xl font-bold mb-4">Transaction History</h2>
          {transactionsLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-24 w-full" />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {transactions && transactions.length > 0 ? (
                transactions.map((tx) => {
                  const status = statusConfig[tx.status as keyof typeof statusConfig];
                  const StatusIcon = status.icon;
                  
                  return (
                    <Card key={tx.id} className="p-4 border-card-border" data-testid={`card-transaction-${tx.id}`}>
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className={status.color}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {status.label}
                            </Badge>
                            <Badge variant="outline" className="font-mono">
                              {tx.paymentMethod.toUpperCase()}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Transaction ID: <span className="font-mono">{tx.transactionId}</span>
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {format(new Date(tx.createdAt), "MMM dd, yyyy 'at' hh:mm a")}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-display text-2xl font-bold text-gold">
                            +{tx.amount} PKR
                          </p>
                        </div>
                      </div>
                    </Card>
                  );
                })
              ) : (
                <Card className="p-8 text-center border-card-border">
                  <p className="text-muted-foreground">No transactions yet</p>
                </Card>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
