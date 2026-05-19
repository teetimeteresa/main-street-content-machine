"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", { email, password, redirect: false });
    if (result?.error) {
      setError("Invalid email or password");
      setLoading(false);
      return;
    }

    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen bg-cream-50 flex items-center justify-center px-4 py-10">
      <div className="max-w-md w-full animate-scale-in">
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl">🏪</Link>
          <h1 className="text-2xl font-bold text-navy-900 mt-2">Welcome back</h1>
          <p className="text-navy-500">Log in to your dashboard</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm border border-amber-100 space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-navy-700 mb-1">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-amber-200 px-4 py-3" required />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-navy-700 mb-1">Password</label>
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border border-amber-200 px-4 py-3" required />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button disabled={loading} className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-full font-semibold transition disabled:opacity-70">{loading ? "Logging in..." : "Log In"}</button>
          <p className="text-center text-sm text-navy-500">Don&apos;t have an account? <Link href="/register" className="text-amber-600 font-semibold hover:underline">Sign up</Link></p>
        </form>
      </div>
    </div>
  );
}
