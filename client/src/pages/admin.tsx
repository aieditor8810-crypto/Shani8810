import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { loginSchema, type LoginCredentials } from "@shared/schema";
import { Clock, CheckCircle2, XCircle, LogOut } from "lucide-react";
import { format } from "date-fns";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { toast } = useToast();

  const form = useForm<LoginCredentials>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const { data: transactions, isLoading, refetch } = useQuery<any[]>({
    queryKey: ["/api/admin/transactions"],
    enabled: isLoggedIn,
  });

  const loginMutation = useMutation({
    mutationFn: async (data: LoginCredentials) => {
      return await apiRequest("POST", "/api/admin/login", data);
    },
    onSuccess: () => {
      setIsLoggedIn(true);
      toast({
        title: "Admin Login Successful",
        description: "Welcome to the admin panel",
      });
      refetch();
    },
    onError: (error: any) => {
      toast({
        title: "Login Failed",
        description: error.message || "Invalid admin credentials",
        variant: "destructive",
      });
    },
  });

  const approveMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("POST", `/api/admin/transactions/${id}/approve`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/transactions"] });
      toast({
        title: "Transaction Approved",
        description: "Funds have been credited to user's wallet",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to approve transaction",
        variant: "destructive",
      });
    },
  });

  const rejectMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("POST", `/api/admin/transactions/${id}/reject`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/transactions"] });
      toast({
        title: "Transaction Rejected",
        description: "Transaction has been marked as rejected",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to reject transaction",
        variant: "destructive",
      });
    },
  });

  const onLogin = async (data: LoginCredentials) => {
    await loginMutation.mutateAsync(data);
  };

  const handleApprove = async (id: string) => {
    await approveMutation.mutateAsync(id);
  };

  const handleReject = async (id: string) => {
    await rejectMutation.mutateAsync(id);
  };

  const handleLogout = async () => {
    await apiRequest("POST", "/api/admin/logout", {});
    setIsLoggedIn(false);
    queryClient.clear();
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-md bg-gradient-primary-gold flex items-center justify-center">
              <span className="text-white font-display font-bold text-3xl">A</span>
            </div>
            <h1 className="font-display text-3xl font-bold mb-2">Admin Portal</h1>
            <p className="text-muted-foreground">Manage deposits and transactions</p>
          </div>

          <Card className="p-6 border-card-border">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onLogin)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Admin Username</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter admin username" {...field} data-testid="input-admin-username" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="Enter password"
                          {...field}
                          data-testid="input-admin-password"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full gradient-primary-gold text-white font-display font-bold"
                  disabled={loginMutation.isPending}
                  data-testid="button-admin-login"
                >
                  {loginMutation.isPending ? "Logging in..." : "Admin Login"}
                </Button>
              </form>
            </Form>
          </Card>
        </div>
      </div>
    );
  }

  const pending = transactions?.filter(tx => tx.status === "pending") || [];
  const approved = transactions?.filter(tx => tx.status === "approved") || [];
  const rejected = transactions?.filter(tx => tx.status === "rejected") || [];

  const TransactionTable = ({ data, showActions = false }: { data: any[], showActions?: boolean }) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>User</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Method</TableHead>
          <TableHead>Transaction ID</TableHead>
          <TableHead>Phone</TableHead>
          <TableHead>Date</TableHead>
          {showActions && <TableHead>Actions</TableHead>}
        </TableRow>
      </TableHeader>
      <TableBody>
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <TableRow key={i}>
              <TableCell><Skeleton className="h-4 w-24" /></TableCell>
              <TableCell><Skeleton className="h-4 w-20" /></TableCell>
              <TableCell><Skeleton className="h-4 w-20" /></TableCell>
              <TableCell><Skeleton className="h-4 w-32" /></TableCell>
              <TableCell><Skeleton className="h-4 w-28" /></TableCell>
              <TableCell><Skeleton className="h-4 w-24" /></TableCell>
              {showActions && <TableCell><Skeleton className="h-8 w-40" /></TableCell>}
            </TableRow>
          ))
        ) : data.length > 0 ? (
          data.map((tx) => (
            <TableRow key={tx.id} data-testid={`row-transaction-${tx.id}`}>
              <TableCell className="font-semibold">{tx.senderUsername}</TableCell>
              <TableCell className="font-display font-bold text-gold">{tx.amount} PKR</TableCell>
              <TableCell>
                <Badge variant="outline">{tx.paymentMethod.toUpperCase()}</Badge>
              </TableCell>
              <TableCell className="font-mono text-sm">{tx.transactionId}</TableCell>
              <TableCell className="font-mono text-sm">{tx.senderPhone}</TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {format(new Date(tx.createdAt), "MMM dd, hh:mm a")}
              </TableCell>
              {showActions && (
                <TableCell>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleApprove(tx.id)}
                      disabled={approveMutation.isPending}
                      className="bg-green-600 hover:bg-green-700"
                      data-testid={`button-approve-${tx.id}`}
                    >
                      <CheckCircle2 className="w-4 h-4 mr-1" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleReject(tx.id)}
                      disabled={rejectMutation.isPending}
                      data-testid={`button-reject-${tx.id}`}
                    >
                      <XCircle className="w-4 h-4 mr-1" />
                      Reject
                    </Button>
                  </div>
                </TableCell>
              )}
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={showActions ? 7 : 6} className="text-center text-muted-foreground">
              No transactions
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b backdrop-blur-lg bg-background/80">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-md bg-gradient-primary-gold flex items-center justify-center">
              <span className="text-white font-display font-bold text-xl">A</span>
            </div>
            <span className="font-display font-bold text-xl gradient-text-primary-gold">
              ADMIN PANEL
            </span>
          </div>
          <Button variant="ghost" onClick={handleLogout} data-testid="button-admin-logout">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>

      <main className="container px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 border-yellow-500/20 bg-yellow-500/5">
            <div className="flex items-center gap-4">
              <Clock className="w-10 h-10 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="font-display text-3xl font-bold" data-testid="text-pending-count">{pending.length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-green-500/20 bg-green-500/5">
            <div className="flex items-center gap-4">
              <CheckCircle2 className="w-10 h-10 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Approved</p>
                <p className="font-display text-3xl font-bold" data-testid="text-approved-count">{approved.length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-red-500/20 bg-red-500/5">
            <div className="flex items-center gap-4">
              <XCircle className="w-10 h-10 text-red-500" />
              <div>
                <p className="text-sm text-muted-foreground">Rejected</p>
                <p className="font-display text-3xl font-bold" data-testid="text-rejected-count">{rejected.length}</p>
              </div>
            </div>
          </Card>
        </div>

        <Card className="border-card-border">
          <Tabs defaultValue="pending" className="w-full">
            <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0">
              <TabsTrigger
                value="pending"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-yellow-500 data-[state=active]:bg-transparent"
                data-testid="tab-pending"
              >
                Pending ({pending.length})
              </TabsTrigger>
              <TabsTrigger
                value="approved"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-green-500 data-[state=active]:bg-transparent"
                data-testid="tab-approved"
              >
                Approved ({approved.length})
              </TabsTrigger>
              <TabsTrigger
                value="rejected"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-red-500 data-[state=active]:bg-transparent"
                data-testid="tab-rejected"
              >
                Rejected ({rejected.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="p-6">
              <TransactionTable data={pending} showActions={true} />
            </TabsContent>

            <TabsContent value="approved" className="p-6">
              <TransactionTable data={approved} />
            </TabsContent>

            <TabsContent value="rejected" className="p-6">
              <TransactionTable data={rejected} />
            </TabsContent>
          </Tabs>
        </Card>
      </main>
    </div>
  );
}
