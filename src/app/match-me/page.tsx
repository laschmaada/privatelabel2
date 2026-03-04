"use client";

import { useState } from "react";
import { ChevronRight, ChevronLeft, Bot, Sparkles, Send, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const QUESTIONS = [
    {
        id: "industry",
        question: "What industry are you active in?",
        options: ["Personal Care", "Food & Beverage", "Textiles", "Chemicals", "Other"],
        multi: false
    },
    {
        id: "volume",
        question: "What is your estimated monthly production volume?",
        options: ["< 500 units", "500 - 5,000 units", "5,000 - 50,000 units", "50,000+ units"],
        multi: false
    },
    {
        id: "needs",
        question: "What manufacturing services do you require?",
        options: ["Full Contract (R&D to Store)", "Packaging Only", "Bulk Supply Only", "R&D / Formulations", "White Label (Off-the-shelf)"],
        multi: true
    },
    {
        id: "timeline",
        question: "When do you need to start production?",
        options: ["ASAP", "1 - 3 Months", "3 - 6 Months", "Planning for next year"],
        multi: false
    },
    {
        id: "certifications",
        question: "Are there specific certifications required?",
        options: ["Halaal/Kosher", "ISO Standards", "Organic", "GMP Certified", "None"],
        multi: true
    }
];

export default function MatchMePage() {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState<Record<string, any>>({});
    const [isFinishing, setIsFinishing] = useState(false);
    const [showResult, setShowResult] = useState(false);
    const [showMatches, setShowMatches] = useState(false);

    const handleSelect = (option: string) => {
        const q = QUESTIONS[step];
        if (q.multi) {
            const current = answers[q.id] || [];
            if (current.includes(option)) {
                setAnswers({ ...answers, [q.id]: current.filter((item: string) => item !== option) });
            } else {
                setAnswers({ ...answers, [q.id]: [...current, option] });
            }
        } else {
            setAnswers({ ...answers, [q.id]: option });
        }
    };

    const nextStep = () => {
        if (step < QUESTIONS.length - 1) {
            setStep(step + 1);
        } else {
            setIsFinishing(true);
            // Simulate AI matching
            setTimeout(() => {
                setIsFinishing(false);
                setShowResult(true);
            }, 3000);
        }
    };

    const currentQ = QUESTIONS[step];
    const progress = ((step + 1) / QUESTIONS.length) * 100;

    if (showMatches) {
        return (
            <div className="max-w-5xl mx-auto px-4 py-20">
                <div className="flex items-center justify-between mb-12">
                    <div>
                        <h1 className="text-4xl font-bold text-slate-900 mb-2">Your Top Matches</h1>
                        <p className="text-slate-600">Based on your specific manufacturing requirements.</p>
                    </div>
                    <button
                        onClick={() => { setShowMatches(false); setShowResult(false); setStep(0); setAnswers({}); }}
                        className="text-sm font-bold text-brand-600 hover:underline"
                    >
                        Start New Search
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        {
                            id: "1",
                            name: "Cape Cosmetics Lab",
                            score: 98,
                            matchReason: "Perfect volume match for 5k-50k units and has required ISO certifications.",
                            location: "Cape Town, WC",
                            image: "https://images.unsplash.com/photo-1556228852-80b6e5eeff06?w=400&h=300&fit=crop"
                        },
                        {
                            id: "2",
                            name: "Jozi Botanicals",
                            score: 92,
                            matchReason: "Specializes in organic formulations which matches your requirements.",
                            location: "Johannesburg, GP",
                            image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop"
                        },
                        {
                            id: "4",
                            name: "Eco-Formulate SA",
                            score: 87,
                            matchReason: "Flexible production lines suitable for your growth phase.",
                            location: "Durban, KZN",
                            image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=400&h=300&fit=crop"
                        }
                    ].map((match) => (
                        <div key={match.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all group">
                            <div className="h-48 relative">
                                <img src={match.image} alt={match.name} className="w-full h-full object-cover" />
                                <div className="absolute top-4 right-4 bg-brand-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                                    {match.score}% Match
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-slate-900 mb-2">{match.name}</h3>
                                <p className="text-slate-500 text-sm mb-4 flex items-center gap-1">
                                    <CheckCircle2 size={14} className="text-green-500" />
                                    Verified Supplier • {match.location}
                                </p>
                                <div className="bg-slate-50 p-4 rounded-xl mb-6">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">AI Matching Reasoning</p>
                                    <p className="text-sm text-slate-600 italic">"{match.matchReason}"</p>
                                </div>
                                <Link
                                    href={`/directory/${match.id}`}
                                    className="flex items-center justify-center w-full py-4 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors"
                                >
                                    View Detailed Profile
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (showResult) {
        return (
            <div className="max-w-3xl mx-auto px-4 py-20 text-center">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} />
                </div>
                <h1 className="text-4xl font-bold text-slate-900 mb-4">Your Matches are Ready!</h1>
                <p className="text-slate-600 mb-10">We've analyzed 450+ suppliers and found 5 that perfectly match your specifications.</p>
                <div className="bg-brand-50 border border-brand-100 p-6 rounded-2xl mb-12 text-left flex items-start gap-4">
                    <Sparkles className="text-brand-600 mt-1 flex-shrink-0" size={24} />
                    <div>
                        <h3 className="font-bold text-brand-900 mb-1">Gemini AI Insight</h3>
                        <p className="text-brand-800 text-sm italic">"Based on your volume requirements of 5,000-50,000 units in the Personal Care industry, we prioritize R&D-heavy facilities with ISO 22716 certification for cosmetic production."</p>
                    </div>
                </div>
                <button
                    onClick={() => setShowMatches(true)}
                    className="bg-brand-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-700 shadow-lg transition-all"
                >
                    View Matches Now
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-4 py-20">
            <div className="mb-12">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-brand-600 uppercase tracking-wider">Matching Engine</span>
                    <span className="text-sm font-medium text-slate-400">Step {step + 1} of {QUESTIONS.length}</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-brand-600 transition-all duration-500 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 min-h-[400px] flex flex-col">
                {!isFinishing ? (
                    <>
                        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 leading-tight">
                            {currentQ.question}
                        </h2>

                        <div className="grid grid-cols-1 gap-3 mb-12 flex-grow">
                            {currentQ.options.map((option) => (
                                <button
                                    key={option}
                                    onClick={() => handleSelect(option)}
                                    className={`p-4 rounded-xl border-2 text-left transition-all ${(currentQ.multi ? (answers[currentQ.id] || []).includes(option) : answers[currentQ.id] === option)
                                        ? "border-brand-600 bg-brand-50 text-brand-700 shadow-sm"
                                        : "border-slate-100 hover:border-slate-300 text-slate-600"
                                        }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-semibold">{option}</span>
                                        {(currentQ.multi ? (answers[currentQ.id] || []).includes(option) : answers[currentQ.id] === option) && (
                                            <CheckCircle2 size={18} className="text-brand-600" />
                                        )}
                                    </div>
                                </button>
                            ))}
                        </div>

                        <div className="flex justify-between items-center pt-8 border-t border-slate-50">
                            <button
                                onClick={() => setStep(Math.max(0, step - 1))}
                                disabled={step === 0}
                                className="flex items-center text-slate-500 hover:text-slate-800 disabled:opacity-30 font-semibold"
                            >
                                <ChevronLeft size={20} className="mr-1" />
                                Back
                            </button>
                            <button
                                onClick={nextStep}
                                disabled={!answers[currentQ.id] || (currentQ.multi && answers[currentQ.id].length === 0)}
                                className="flex items-center bg-brand-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-brand-700 disabled:opacity-50 transition-all shadow-md group"
                            >
                                {step === QUESTIONS.length - 1 ? "Finish Matching" : "Next Question"}
                                <ChevronRight size={20} className="ml-1 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="flex-grow flex flex-col items-center justify-center py-20">
                        <div className="relative mb-8">
                            <Bot size={64} className="text-brand-600 animate-bounce" />
                            <div className="absolute -top-2 -right-2">
                                <Sparkles size={24} className="text-brand-400 animate-pulse" />
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">Analyzing Suppliers...</h3>
                        <p className="text-slate-500 text-center max-w-sm">
                            Our Gemini AI is currently cross-referencing your requirements with our supplier database.
                        </p>
                    </div>
                )}
            </div>

            <div className="mt-8 flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200">
                <Bot size={20} className="text-slate-400 mt-0.5" />
                <p className="text-xs text-slate-500 leading-relaxed">
                    LabelBridge AI anonymously analyzes your requirements to protect your IP while finding the best production matches.
                    No contact information is shared until you decide to connect.
                </p>
            </div>
        </div>
    );
}
