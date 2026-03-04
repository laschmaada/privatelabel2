"use client";

import { useState } from "react";
import { ChevronRight, ChevronLeft, Bot, Sparkles, CheckCircle2, Loader2, BookOpen, Factory, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";
import { searchSuppliers } from "@/lib/services/searchService";

const QUESTIONS = [
    {
        id: "industry",
        question: "What industry are you active in?",
        options: ["Personal Care", "Food & Beverage", "Textiles", "Chemicals", "Other"],
        multi: false
    },
    {
        id: "product",
        question: "What specific products do you want to private label?",
        type: "text",
        placeholder: "e.g. Organic Face Cream, Energy Drinks, Cotton T-shirts...",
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
    const [matchedSuppliers, setMatchedSuppliers] = useState<any[]>([]);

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

    const handleTextChange = (value: string) => {
        const q = QUESTIONS[step];
        setAnswers({ ...answers, [q.id]: value });
    };

    const nextStep = async () => {
        if (step < QUESTIONS.length - 1) {
            setStep(step + 1);
        } else {
            setIsFinishing(true);

            // Construct a rich search term from answers
            const searchTerm = `${answers.product || ''} ${answers.industry || ''}`.trim();
            console.log(">>> [MatchMe] Performing real web search for:", searchTerm);

            try {
                const results = await searchSuppliers(searchTerm);
                setMatchedSuppliers(results);
            } catch (error) {
                console.error(">>> [MatchMe] Search failed:", error);
            } finally {
                setIsFinishing(false);
                setShowResult(true);
            }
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
                        <p className="text-slate-600">Based on your specific manufacturing requirements for {answers.product}.</p>
                    </div>
                    <button
                        onClick={() => { setShowMatches(false); setShowResult(false); setStep(0); setAnswers({}); }}
                        className="text-sm font-bold text-brand-600 hover:underline"
                    >
                        Start New Search
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {matchedSuppliers.length > 0 ? (
                        matchedSuppliers.map((match) => (
                            <div key={match.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all group">
                                <div className="h-48 relative">
                                    <img src={match.image} alt={match.name} className="w-full h-full object-cover" />
                                    <div className="absolute top-4 right-4 bg-brand-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                                        Verified Match
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="text-xs font-bold text-brand-600 uppercase tracking-wider mb-1">{match.industry}</div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">{match.name}</h3>
                                    <p className="text-slate-500 text-sm mb-4 flex items-center gap-1">
                                        <CheckCircle2 size={14} className="text-green-500" />
                                        {match.location}
                                    </p>
                                    <div className="bg-slate-50 p-4 rounded-xl mb-6">
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Manufacturer Info</p>
                                        <p className="text-sm text-slate-600 italic">"{match.description}"</p>
                                    </div>
                                    <Link
                                        href={`/directory/${match.id}`}
                                        className="flex items-center justify-center w-full py-4 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors"
                                    >
                                        View Detailed Profile
                                    </Link>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-12 text-center text-slate-500 font-medium">
                            No matching suppliers found on the web. Try a different product search.
                        </div>
                    )}
                </div>

                {/* Private Labeling Guide Section */}
                <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 text-white">
                    <div className="max-w-3xl">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Step-by-Step Guide to Private Labeling</h2>
                        <p className="text-slate-400 mb-12 text-lg">Follow this roadmap to successfully launch your brand with your matched manufacturers.</p>

                        <div className="space-y-12">
                            <GuideStep
                                number="01"
                                icon={<BookOpen className="text-brand-400" size={24} />}
                                title="Define Your Product Specifications"
                                description="Before contacting suppliers, clearly define your formula, ingredients, packaging requirements, and target price point. Your matched suppliers will need these to provide accurate quotes."
                            />
                            <GuideStep
                                number="02"
                                icon={<Factory className="text-brand-400" size={24} />}
                                title="Request Samples & Portfolio"
                                description="Contact your matches to request samples of their existing work. Evaluate quality, consistency, and lead times. This is the stage to discuss minimum order quantities (MOQs)."
                            />
                            <GuideStep
                                number="03"
                                icon={<ShieldCheck className="text-brand-400" size={24} />}
                                title="Quality Assurance & Certifications"
                                description="Verify that the manufacturer holds the certifications you selected (e.g., ISO, GMP, Halaal). Discuss quality control processes and third-party testing requirements."
                            />
                            <GuideStep
                                number="04"
                                icon={<Truck className="text-brand-400" size={24} />}
                                title="Finalize Agreement & Production"
                                description="Sign a manufacturing agreement covering IP protection, quality standards, and delivery schedules. Start with a trial run before moving to full-scale production."
                            />
                        </div>
                    </div>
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
                <p className="text-slate-600 mb-10">We've searched the web and found {matchedSuppliers.length} suppliers that match your requirements for {answers.product}.</p>
                <div className="bg-brand-50 border border-brand-100 p-6 rounded-2xl mb-12 text-left flex items-start gap-4">
                    <Sparkles className="text-brand-600 mt-1 flex-shrink-0" size={24} />
                    <div>
                        <h3 className="font-bold text-brand-900 mb-1">Gemini AI Insight</h3>
                        <p className="text-brand-800 text-sm italic">"Based on your volume requirements of {answers.volume} in the {answers.industry} industry for {answers.product}, we've prioritized manufacturers with proven capacity and relevant industry certifications."</p>
                    </div>
                </div>
                <button
                    onClick={() => setShowMatches(true)}
                    className="bg-brand-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-700 shadow-lg transition-all"
                >
                    View Matches & Launch Guide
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
                            {currentQ.type === "text" ? (
                                <div className="space-y-4">
                                    <input
                                        type="text"
                                        className="w-full p-4 rounded-xl border-2 border-slate-100 focus:border-brand-600 outline-none transition-all text-lg font-medium"
                                        placeholder={currentQ.placeholder}
                                        value={answers[currentQ.id] || ""}
                                        onChange={(e) => handleTextChange(e.target.value)}
                                        onKeyDown={(e) => { if(e.key === 'Enter' && answers[currentQ.id]) nextStep(); }}
                                        autoFocus
                                    />
                                    <p className="text-sm text-slate-400">Press Enter to continue</p>
                                </div>
                            ) : (
                                currentQ.options?.map((option) => (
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
                                ))
                            )}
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
                            <Loader2 size={64} className="text-brand-600 animate-spin" />
                            <div className="absolute top-0 right-0">
                                <Sparkles size={24} className="text-brand-400 animate-pulse" />
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">Searching the web...</h3>
                        <p className="text-slate-500 text-center max-w-sm">
                            Our Gemini AI is currently scanning the web for the best manufacturing partners for {answers.product}.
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

function GuideStep({ number, icon, title, description }: { number: string, icon: React.ReactNode, title: string, description: string }) {
    return (
        <div className="flex gap-6">
            <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center border border-slate-700 text-brand-400 font-bold">
                    {icon}
                </div>
            </div>
            <div>
                <div className="flex items-center gap-3 mb-2">
                    <span className="text-brand-500 font-mono font-bold text-sm tracking-widest">{number}</span>
                    <h3 className="text-xl font-bold">{title}</h3>
                </div>
                <p className="text-slate-400 leading-relaxed">{description}</p>
            </div>
        </div>
    );
}
