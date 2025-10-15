import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Copy, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { insertTransactionSchema } from "@shared/schema";
import type { InsertTransaction } from "@shared/schema";
import { z } from "zod";

interface DepositModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: Omit<InsertTransaction, "userId">) => Promise<void>;
  isPending: boolean;
}

const depositFormSchema = insertTransactionSchema.omit({ userId: true });

export function DepositModal({ open, onOpenChange, onSubmit, isPending }: DepositModalProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof depositFormSchema>>({
    resolver: zodResolver(depositFormSchema),
    defaultValues: {
      amount: "",
      paymentMethod: "jazzcash",
      transactionId: "",
      senderPhone: "",
      senderUsername: "",
    },
  });

  const paymentMethod = form.watch("paymentMethod");

  const paymentAccounts = {
    jazzcash: {
      name: "JazzCash",
      number: "03008810592",
      color: "text-red-500",
    },
    easypaisa: {
      name: "EasyPaisa",
      number: "03496892344",
      color: "text-green-500",
    },
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast({
      title: "Copied!",
      description: `${field} copied to clipboard`,
    });
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = async (data: z.infer<typeof depositFormSchema>) => {
    await onSubmit(data);
    form.reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl gradient-text-primary-gold">
            Deposit Funds
          </DialogTitle>
          <DialogDescription>
            Transfer funds to the account below and submit your transaction details
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div>
            <Label className="text-base font-semibold mb-3 block">Select Payment Method</Label>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(paymentAccounts).map(([key, account]) => (
                <Card
                  key={key}
                  className={`p-4 cursor-pointer transition-all hover-elevate ${
                    paymentMethod === key ? "border-gold ring-2 ring-gold/20" : ""
                  }`}
                  onClick={() => form.setValue("paymentMethod", key as "jazzcash" | "easypaisa")}
                  data-testid={`card-payment-${key}`}
                >
                  <div className="text-center">
                    <h3 className={`font-display font-bold text-xl ${account.color} mb-2`}>
                      {account.name}
                    </h3>
                    <div className="flex items-center justify-center gap-2 bg-muted/50 rounded-md p-2">
                      <span className="font-mono font-semibold" data-testid={`text-account-${key}`}>
                        {account.number}
                      </span>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8"
                        onClick={(e) => {
                          e.stopPropagation();
                          copyToClipboard(account.number, account.name);
                        }}
                        data-testid={`button-copy-${key}`}
                      >
                        {copiedField === account.name ? (
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amount (PKR)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Enter amount"
                        {...field}
                        data-testid="input-amount"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="senderUsername"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Username</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your username"
                        {...field}
                        data-testid="input-sender-username"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="senderPhone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Phone Number</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="03XXXXXXXXX"
                        {...field}
                        data-testid="input-sender-phone"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="transactionId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Transaction ID</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter transaction ID from receipt"
                        {...field}
                        data-testid="input-transaction-id"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="pt-4">
                <Button
                  type="submit"
                  className="w-full gradient-primary-gold text-white font-display font-bold text-lg"
                  disabled={isPending}
                  data-testid="button-submit-deposit"
                >
                  {isPending ? "Submitting..." : "Submit Deposit Request"}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
