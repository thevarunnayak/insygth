"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

import { login } from "@/lib/auth/actions";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const [isPending, startTransition] = useTransition();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [result, setResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const isFormValid =
    email.trim().length > 0 &&
    password.trim().length > 0;

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setResult(null);

    startTransition(async () => {
      const response = await login({
        email,
        password,
      });

      if (response) {
        setResult(response);
      }
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card>
        <CardContent className="p-10">
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {result && (
              <Alert variant="destructive">
                <AlertCircle />

                <AlertTitle>
                  Login Failed
                </AlertTitle>

                <AlertDescription>
                  {result.message}
                </AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">
                Email Address
              </Label>

              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">
                Password
              </Label>

              <div className="relative">
                <Input
                  id="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                />

                <button
                  type="button"
                  className="absolute inset-y-0 right-4 flex items-center text-zinc-400 hover:text-zinc-200 transition-colors"
                  onClick={() =>
                    setShowPassword(
                      (prev) => !prev
                    )
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                className="text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                Forgot Password?
              </button>
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={
                !isFormValid || isPending
              }
            >
              {isPending
                ? "Signing In..."
                : "Sign In"}
            </Button>

            <p className="text-center text-[15px] text-zinc-400">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="text-primary hover:underline"
              >
                Create Account
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}