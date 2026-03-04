"use client";

import { useState } from "react";
import { Search, Filter, MapPin, CheckCircle2, Star, ChevronRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { searchSuppliers } from "@/lib/services/searchService";

const SAMPLE_SUPPLIERS = [
    {
        id: "1",
        name: "Cape Cosmetics Lab",
        industry: "Personal Care",
        location: "Cape Town, WC",
        rating: 4.8,
        reviews: 24,
        verificationStatus: "Verified",
        description: "Specializing in high-end skincare and botanical beauty formulations.",
        services: ["R&D", "Packaging", "Contract Manufacturing"],
        image: "https://images.unsplash.com/photo-1556228852-80b6e5eeff06?w=400&h=300&fit=crop"
    },
    {
        id: "2",
        name: "Jozi Food Solutions",
        industry: "Food & Beverage",
        location: "Johannesburg, GP",
        rating: 4.5,
        reviews: 18,
        verificationStatus: "Verified",
        description: "Large scale dry food blending and custom condiment manufacturing.",
        services: ["Packaging", "Supply Chain", "Bulk Production"],
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop"
    },
    {
        id: "3",
        name: "Durban Textile Hub",
        industry: "Textiles",
        location: "Durban, KZN",
        rating: 4.2,
        reviews: 12,
        verificationStatus: "Unverified",
        description: "Ethically sourced cotton garments and private label fashion production.",
        services: ["Design", "Manufacturing", "Logistics"],
        image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=400&h=300&fit=crop"
    }
];

export default function DirectoryPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [suppliers, setSuppliers] = useState(SAMPLE_SUPPLIERS);
    const [loading, setLoading] = useState(false);

    const handleSearch = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!searchQuery.trim()) return;

        setLoading(true);
        try {
            const results = await searchSuppliers(searchQuery);
            setSuppliers(results as any);
        } catch (error) {
            console.error("Search failed:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                <div>
                    <h1 className="text-4xl font-bold text-slate-900 mb-2">Supplier Directory</h1>
                    <p className="text-slate-600">Discover South Africa's most capable manufacturing partners.</p>
                </div>

                <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <div className="relative flex-grow min-w-[300px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by industry or product..."
                            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all outline-none"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center justify-center gap-2 px-6 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors font-bold disabled:opacity-50 min-w-[120px]"
                    >
                        {loading ? <Loader2 className="animate-spin" size={18} /> : "Search"}
                    </button>
                    <button
                        type="button"
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-700 font-medium"
                    >
                        <Filter size={18} />
                        Filters
                    </button>
                </form>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-24 space-y-4">
                    <Loader2 className="animate-spin text-brand-600" size={48} />
                    <p className="text-slate-500 font-medium italic">Searching the web...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {suppliers.length > 0 ? (
                        suppliers.map((supplier: any) => (
                            <SupplierCard key={supplier.id} supplier={supplier} />
                        ))
                    ) : (
                        <div className="col-span-full py-24 text-center">
                            <p className="text-slate-500 text-lg font-medium">No manufacturers found matching your search. Try broadening your query.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

function SupplierCard({ supplier }: { supplier: any }) {
    return (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all group">
            <div className="relative h-48 w-full bg-slate-200">
                <img
                    src={supplier.image || "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop"}
                    alt={supplier.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {(supplier.verificationStatus === "Verified" || supplier.status === "Verified") && (
                    <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-md">
                        <CheckCircle2 size={12} />
                        Verified
                    </div>
                )}
            </div>

            <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <div className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                        {supplier.industry}
                    </div>
                    <div className="flex items-center gap-1 text-sm font-medium text-slate-500">
                        <Star size={14} className="fill-yellow-400 text-yellow-400" />
                        {supplier.rating || "4.0"} ({supplier.reviews || "0"})
                    </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight">{supplier.name}</h3>

                <div className="flex items-center gap-1 text-sm text-slate-500 mb-4">
                    <MapPin size={14} />
                    {supplier.location}
                </div>

                <p className="text-sm text-slate-600 mb-6 line-clamp-2">
                    {supplier.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6 min-h-[24px]">
                    {supplier.services && supplier.services.length > 0 ? supplier.services.map((service: string) => (
                        <span key={service} className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded uppercase tracking-wide">
                            {service}
                        </span>
                    )) : (
                        <span className="text-[10px] font-bold bg-slate-100 text-slate-400 px-2 py-0.5 rounded uppercase tracking-wide">
                            Contract Manufacturing
                        </span>
                    )}
                </div>

                <Link
                    href={`/directory/${supplier.id}`}
                    className="flex items-center justify-center w-full py-3 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors group/btn"
                >
                    View Full Profile
                    <ChevronRight size={16} className="ml-1 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    );
}
