"use client";

import { useState } from "react";
import useAuth from "@/hooks/useAuth";
import Link from "next/link";
import { Mail, Lock, User, Building2, Loader2, ArrowRight } from "lucide-react";

export default function SignupPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [role, setRole] = useState<"seeker" | "supplier">("seeker");
    const [pending, setPending] = useState(false);
    const [error, setError] = useState("");
    const { signUp } = useAuth();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setPending(true);
        setError("");

        const { error } = await signUp(email, password, role, name);
        if (error) {
            setError(error);
            setPending(false);
        }
    };

    return (
        <div className="max-w-md mx-auto py-20 px-4">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Join LabelBridge</h1>
                <p className="text-slate-500 mb-8">Start your manufacturing journey today.</p>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSignup} className="space-y-6">
                    <div className="grid grid-cols-2 gap-3 mb-6">
                        <button
                            type="button"
                            onClick={() => setRole("seeker")}
                            className={`py-3 rounded-xl border-2 font-bold transition-all ${role === "seeker" ? "border-brand-600 bg-brand-50 text-brand-700" : "border-slate-100 text-slate-500"
                                }`}
                        >
                            Seeker
                        </button>
                        <button
                            type="button"
                            onClick={() => setRole("supplier")}
                            className={`py-3 rounded-xl border-2 font-bold transition-all ${role === "supplier" ? "border-brand-600 bg-brand-50 text-brand-700" : "border-slate-100 text-slate-500"
                                }`}
                        >
                            Supplier
                        </button>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Full Name / Business Name</label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="text"
                                required
                                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                                placeholder="John Doe Enterprises"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Business Email</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="email"
                                required
                                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                                placeholder="you@company.co.za"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="password"
                                required
                                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                                placeholder="Minimum 6 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={pending}
                        className="w-full py-4 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 shadow-lg shadow-brand-200 transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                    >
                        {pending ? <Loader2 className="animate-spin" size={20} /> : "Create Account"}
                        {!pending && <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}
                    </button>
                </form>

                <div className="mt-8 pt-8 border-t border-slate-100 text-center">
                    <p className="text-slate-500">
                        Already have an account?{" "}
                        <Link href="/auth/login" className="text-brand-600 font-bold hover:underline">Login</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
