
"use client";

import { useState } from "react";
import {
  LockKeyhole,
  ShieldCheck,
  UserRound,
  UserPlus,
} from "lucide-react";

import Input from "../UI/Input";
import Button from "../UI/Button";

export interface AdminLoginCredentials {
  username: string;
  password: string;
}

interface AdminLoginFormProps {
  onSubmit: (credentials: AdminLoginCredentials) => Promise<void>;
  onRegister: () => void;
  isLoading?: boolean;
}

export default function AdminLoginForm({
  onSubmit,
  onRegister,
  isLoading = false,
}: AdminLoginFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      await onSubmit({ username, password });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Login failed. Please try again."
      );
    }
  };

  return (
    <div className="w-full bg-white p-4 sm:p-6">
      <div className="mb-5 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e1ecff] text-[#1456ad]">
          <ShieldCheck size={28} />
        </div>

        <h3 className="mt-3 text-lg font-extrabold text-[#142b57]">
          Welcome, Admin
        </h3>

        <p className="mt-1 text-xs text-[#71809b]">
          Enter your credentials to continue.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 text-blue-900">
        <Input
          id="admin-username"
          name="username"
          type="text"
          label="Username"
          icon={<UserRound size={18} />}
          placeholder="Enter admin username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <Input
          id="admin-password"
          name="password"
          type="password"
          label="Password"
          icon={<LockKeyhole size={18} />}
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <Button
          type="submit"
          variant="primary"
          size="md"
          fullWidth
          disabled={isLoading}
          leftIcon={<ShieldCheck size={18} />}
          className="h-11 rounded-xl font-bold"
        >
          {isLoading ? "Logging in..." : "Login to Admin Portal"}
        </Button>

       
      </form>
    </div>
  );
}
