"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Menu, X, User } from "lucide-react";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">L</span>
                            </div>
                            <span className="text-xl font-bold text-slate-900 tracking-tight">
                                LabelBridge<span className="text-brand-600">SA</span>
                            </span>
                        </Link>
                    </div>

                    <nav className="hidden md:flex space-x-8 items-center">
                        <Link href="/directory" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
                            Supplier Directory
                        </Link>
                        <Link href="/match-me" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
                            Match Me
                        </Link>
                        <div className="h-4 w-px bg-slate-200"></div>
                        <Link href="/auth/login" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors flex items-center gap-2">
                            <User size={18} />
                            Login
                        </Link>
                        <Link href="/auth/signup" className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 transition-all shadow-sm active:scale-95">
                            Sign Up
                        </Link>
                    </nav>

                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-slate-600 hover:text-brand-600 focus:outline-none"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-b border-slate-200 py-4 px-4 space-y-4 shadow-xl animate-in slide-in-from-top duration-300">
                    <Link href="/directory" className="block text-base font-medium text-slate-600 hover:text-brand-600">
                        Supplier Directory
                    </Link>
                    <Link href="/match-me" className="block text-base font-medium text-slate-600 hover:text-brand-600">
                        Match Me
                    </Link>
                    <div className="border-t border-slate-100 pt-4 flex flex-col space-y-4">
                        <Link href="/auth/login" className="text-base font-medium text-slate-600 hover:text-brand-600">
                            Login
                        </Link>
                        <Link href="/auth/signup" className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium text-center shadow-md">
                            Sign Up
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
