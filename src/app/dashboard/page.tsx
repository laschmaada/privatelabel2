"use client";

import useAuth from "@/hooks/useAuth";
import {
    Building2,
    Search,
    MessageSquare,
    Settings,
    Bell,
    CheckCircle2,
    Clock,
    ArrowUpRight,
    TrendingUp,
    LayoutDashboard
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
    const { user } = useAuth();

    // Real app: fetch user details and matches from Firestore
    const mockUser = {
        name: "John's Organic Skincare",
        role: "seeker",
        recentMatches: [
            { id: "1", name: "Cape Cosmetics Lab", score: 98, status: "Active" },
            { id: "4", name: "Jozi Botanicals", score: 85, status: "Pending" }
        ]
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-1">Business Dashboard</h1>
                    <p className="text-slate-500 font-medium">Welcome back, {mockUser.name}</p>
                </div>
                <div className="flex gap-3">
                    <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 relative">
                        <Bell size={20} />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </button>
                    <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50">
                        <Settings size={20} />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <StatCard title="Total Matches" value="12" icon={<Building2 className="text-brand-600" size={24} />} change="+2 this week" />
                <StatCard title="Active Inquiries" value="4" icon={<MessageSquare className="text-brand-600" size={24} />} change="No growth" />
                <StatCard title="Profile Views" value="850" icon={<TrendingUp className="text-brand-600" size={24} />} change="+15%" />
                <StatCard title="Lead Time Avg." value="5.2w" icon={<Clock className="text-brand-600" size={24} />} change="-0.5w" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h2 className="font-bold text-slate-900 text-xl flex items-center gap-2">
                                <CheckCircle2 className="text-brand-600" size={20} />
                                Recent AI Matches
                            </h2>
                            <Link href="/match-me" className="text-sm font-bold text-brand-600 hover:underline">New Search</Link>
                        </div>
                        <div className="divide-y divide-slate-50">
                            {mockUser.recentMatches.map((match) => (
                                <div key={match.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center font-bold text-slate-600">
                                            {match.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900">{match.name}</h3>
                                            <div className="flex items-center gap-2 mt-0.5">
                                                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Matching Accuracy:</span>
                                                <span className="text-xs font-bold text-brand-600">{match.score}%</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${match.status === "Active" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                                            }`}>
                                            {match.status}
                                        </span>
                                        <Link href={`/directory/${match.id}`} className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                                            <ArrowUpRight size={20} className="text-slate-400" />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
                            <button className="text-sm font-bold text-slate-600 hover:text-brand-600">View All Matches</button>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-1 space-y-8">
                    <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden group">
                        <h3 className="text-xl font-bold mb-4 relative z-10">Upgrade to Pro</h3>
                        <p className="text-slate-400 text-sm mb-6 relative z-10 leading-relaxed">
                            Unlock direct manufacturer contact, NDA templates, and priority procurement support.
                        </p>
                        <button className="w-full py-3 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-all relative z-10 shadow-lg shadow-brand-900">
                            Go Premium
                        </button>
                        <LayoutDashboard className="absolute -bottom-4 -right-4 text-slate-800 opacity-20 group-hover:scale-110 transition-transform" size={160} />
                    </div>

                    <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                        <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                            <Search className="text-brand-600" size={20} />
                            Recent Searches
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex justify-between items-center text-sm">
                                <span className="text-slate-600">Organic Cosmetics KZN</span>
                                <span className="text-slate-400 text-xs">2h ago</span>
                            </li>
                            <li className="flex justify-between items-center text-sm">
                                <span className="text-slate-600">Bulk Detergents Gauteng</span>
                                <span className="text-slate-400 text-xs">Yesterday</span>
                            </li>
                            <li className="flex justify-between items-center text-sm">
                                <span className="text-slate-600">Textile Manufacturers</span>
                                <span className="text-slate-400 text-xs">3 days ago</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, icon, change }: { title: string, value: string, icon: React.ReactNode, change: string }) {
    return (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-brand-50 rounded-2xl">
                    {icon}
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-lg ${change.startsWith("+") ? "bg-green-100 text-green-700" : change.startsWith("-") ? "bg-red-100 text-red-700" : "bg-slate-100 text-slate-600"
                    }`}>
                    {change}
                </span>
            </div>
            <div>
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">{title}</h4>
                <span className="text-3xl font-extrabold text-slate-900 tracking-tight">{value}</span>
            </div>
        </div>
    );
}
