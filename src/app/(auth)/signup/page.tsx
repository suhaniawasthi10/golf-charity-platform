/**
 * SIGNUP PAGE
 *
 * Similar to login, but creates a new account.
 * When a user signs up via Supabase Auth, our database trigger
 * (handle_new_user) automatically creates their profile row.
 *
 * That's like having a Mongoose post-save hook that runs after User.create()
 */

import Link from "next/link";
import { SignupForm } from "./signup-form";

export default function SignupPage() {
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
          <h2 className="text-xl font-semibold text-white mb-6">Create your account</h2>

          <SignupForm />

          <p className="text-center text-gray-400 text-sm mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-[#22c55e] hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
