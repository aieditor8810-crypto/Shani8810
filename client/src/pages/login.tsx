import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useLocation } from "wouter";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { loginSchema, type LoginCredentials } from "@shared/schema";

export default function Login() {
  const [, setLocation] = useLocation();
  
  const form = useForm<LoginCredentials>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginCredentials) => {
    // This will be connected in Task 3
    console.log("Login:", data);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/">
            <a className="inline-flex items-center gap-2 mb-4">
              <div className="w-12 h-12 rounded-md bg-gradient-primary-gold flex items-center justify-center">
                <span className="text-white font-display font-bold text-2xl">C</span>
              </div>
              <span className="font-display font-bold text-3xl gradient-text-primary-gold">
                CASINO
              </span>
            </a>
          </Link>
          <h1 className="font-display text-3xl font-bold mt-4 mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">Login to continue playing</p>
        </div>

        <Card className="p-6 border-card-border">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your username" {...field} data-testid="input-login-username" />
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
                        placeholder="Enter your password"
                        {...field}
                        data-testid="input-login-password"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full gradient-primary-gold text-white font-display font-bold"
                disabled={form.formState.isSubmitting}
                data-testid="button-login-submit"
              >
                {form.formState.isSubmitting ? "Logging in..." : "Login"}
              </Button>
            </form>
          </Form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link href="/register">
                <a className="text-primary font-semibold hover:underline" data-testid="link-register">
                  Register here
                </a>
              </Link>
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Admin?{" "}
              <Link href="/admin">
                <a className="text-gold font-semibold hover:underline" data-testid="link-admin">
                  Admin Login
                </a>
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
