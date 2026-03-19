/**
 * LOGIN PAGE
 *
 * In MERN: You'd have a Login.jsx component with a form,
 * an onSubmit handler that calls axios.post('/api/auth/login'),
 * and an Express route that checks credentials.
 *
 * In Next.js: We use "Server Actions" — the login() function below
 * runs on the SERVER (like Express), but is called directly from the form.
 * No need for axios or fetch!
 *
 * 'use server' = this code runs on the server (like Express)
 * 'use client' = this code runs in the browser (like React)
 */

import Link from "next/link";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f1a0f] via-[#1a2e1a] to-[#0d1f0d] px-4">
      <div className="w-full max-w-md">
        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">
            Golf<span className="text-[#22c55e]">Gives</span>
          </h1>
          <p className="text-gray-400 mt-2">Play Golf. Win Prizes. Give Back.</p>
        </div>

        {/* Card */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
          <h2 className="text-xl font-semibold text-white mb-6">Welcome back</h2>

          <LoginForm />

          <p className="text-center text-gray-400 text-sm mt-6">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-[#22c55e] hover:underline font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
