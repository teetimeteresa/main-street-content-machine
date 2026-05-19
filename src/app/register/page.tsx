"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Registration failed");
      setLoading(false);
      return;
    }

    const result = await signIn("credentials", { email, password, redirect: false });
    if (result?.ok) router.push("/dashboard");
  }

  return (
    <div className="min-h-screen bg-cream-50 flex items-center justify-center px-4 py-10">
      <div className="max-w-md w-full animate-scale-in">
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl">🏪</Link>
          <h1 className="text-2xl font-bold text-navy-900 mt-2">Create your account</h1>
          <p className="text-navy-500">Start your content machine</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm border border-amber-100 space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-navy-700 mb-1">Name</label>
            <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-amber-200 px-4 py-3" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-navy-700 mb-1">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-amber-200 px-4 py-3" required />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-navy-700 mb-1">Password</label>
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border border-amber-200 px-4 py-3" required minLength={8} />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button disabled={loading} className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-full font-semibold transition disabled:opacity-70">{loading ? "Creating account..." : "Create Account"}</button>
          <p className="text-center text-sm text-navy-500">Already have an account? <Link href="/login" className="text-amber-600 font-semibold hover:underline">Log in</Link></p>
        </form>
      </div>
    </div>
  );
}
