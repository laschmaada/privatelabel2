"use client";

import { CheckCircle2, MapPin, Star, Building2, Globe, Mail, Phone, ArrowLeft, Shield } from "lucide-react";
import Link from "next/link";

export default function SupplierProfilePage({ params }: { params: { id: string } }) {
    // In a real app, fetch data from Firestore using params.id
    const supplier = {
        id: params.id,
        name: "Cape Cosmetics Lab",
        industry: "Personal Care",
        location: "Cape Town, WC",
        rating: 4.8,
        reviews: 24,
        verificationStatus: "Verified",
        description: "Cape Cosmetics Lab is a premier contract manufacturer specializing in high-end skincare, hair care, and botanical beauty formulations. We pride ourselves on using locally sourced South African ingredients like Rooibos and Marula oil.",
        services: ["R&D", "Packaging", "Contract Manufacturing", "Bulk Supply", "Fragrance Design"],
        certifications: ["ISO 22716", "Ecocert", "Halaal", "GMP"],
        capacity: "50,000 units / month",
        leadTime: "4-6 weeks",
        website: "https://capecosmetics.co.za",
        image: "https://images.unsplash.com/photo-1556228852-80b6e5eeff06?w=1200&h=400&fit=crop"
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link href="/directory" className="inline-flex items-center text-slate-500 hover:text-brand-600 mb-8 font-medium">
                <ArrowLeft size={18} className="mr-2" />
                Back to Directory
            </Link>

            <div className="relative h-[300px] md:h-[400px] w-full rounded-3xl overflow-hidden mb-12">
                <img src={supplier.image} alt={supplier.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8 text-white">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="bg-brand-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                            {supplier.industry}
                        </span>
                        {supplier.verificationStatus === "Verified" && (
                            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                <CheckCircle2 size={12} />
                                Verified Partner
                            </span>
                        )}
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{supplier.name}</h1>
                    <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
                        <div className="flex items-center gap-2">
                            <MapPin size={18} className="text-brand-400" />
                            {supplier.location}
                        </div>
                        <div className="flex items-center gap-2">
                            <Star size={18} className="text-yellow-400 fill-yellow-400" />
                            {supplier.rating} ({supplier.reviews} reviews)
                        </div>
                        <div className="flex items-center gap-2">
                            <Globe size={18} className="text-blue-400" />
                            {supplier.website.replace("https://", "")}
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-12">
                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">About the Manufacturer</h2>
                        <p className="text-slate-600 leading-relaxed text-lg">
                            {supplier.description}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Services Offered</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {supplier.services.map((s) => (
                                <div key={s} className="flex items-center gap-3 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                                    <div className="w-10 h-10 bg-brand-50 text-brand-600 rounded-xl flex items-center justify-center">
                                        <Building2 size={20} />
                                    </div>
                                    <span className="font-bold text-slate-700">{s}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Certifications & Compliance</h2>
                        <div className="flex flex-wrap gap-3">
                            {supplier.certifications.map((c) => (
                                <div key={c} className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-bold border border-slate-200">
                                    <Shield size={16} className="text-slate-400" />
                                    {c}
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl sticky top-24">
                        <h3 className="text-xl font-bold text-slate-900 mb-6">Quick Connectivity</h3>

                        <div className="space-y-6 mb-8">
                            <div className="flex justify-between items-center text-sm border-b border-slate-100 pb-3">
                                <span className="text-slate-500 font-medium">Production Capacity</span>
                                <span className="text-slate-900 font-bold">{supplier.capacity}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm border-b border-slate-100 pb-3">
                                <span className="text-slate-500 font-medium">Standard Lead Time</span>
                                <span className="text-slate-900 font-bold">{supplier.leadTime}</span>
                            </div>
                        </div>

                        <button className="w-full py-4 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 shadow-lg shadow-brand-100 transition-all mb-4 flex items-center justify-center gap-2">
                            <Mail size={18} />
                            Request Information
                        </button>
                        <button className="w-full py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                            <Phone size={18} />
                            Book Introduction Call
                        </button>
                        <p className="mt-4 text-[10px] text-center text-slate-400 leading-relaxed uppercase tracking-widest font-bold">
                            Securely powered by LabelBridge Connect
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
