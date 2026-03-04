import Link from 'next/link';
import { ArrowRight, ShieldCheck, Search, Users, Building2, Zap } from 'lucide-react';

export default function Home() {
    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-20 pb-24 md:pt-32 md:pb-32 bg-white">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-sm font-semibold mb-6 border border-brand-100">
                            <span className="flex h-2 w-2 rounded-full bg-brand-600 animate-pulse"></span>
                            <span>Connecting SA Manufacturers with Global Opportunities</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight mb-8">
                            Bridge the Gap to <span className="text-brand-600">Premium Manufacturing</span>
                        </h1>
                        <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                            South Africa's leading B2B platform for private label, contract manufacturing, and strategic supplier matching.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link
                                href="/match-me"
                                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-brand-600 rounded-xl shadow-lg hover:bg-brand-700 hover:shadow-xl transition-all active:scale-95 group"
                            >
                                Match Me with Suppliers
                                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                href="/directory"
                                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all active:scale-95"
                            >
                                Explore Directory
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-1/4 -left-64 w-96 h-96 bg-brand-100 rounded-full blur-[128px] opacity-50"></div>
                <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-blue-100 rounded-full blur-[128px] opacity-50"></div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-slate-50 border-y border-slate-200">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Designed for the Modern B2 ecosystem</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">Cutting-edge features to streamline your manufacturing partnerships.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Search className="text-brand-600" size={32} />}
                            title="Smart Search"
                            description="Real-time web crawling and AI parsing to find unlisted gems in the SA market."
                        />
                        <FeatureCard
                            icon={<ShieldCheck className="text-brand-600" size={32} />}
                            title="Verified Profiles"
                            description="Thoroughly vetted suppliers with verified capacity and industry certifications."
                        />
                        <FeatureCard
                            icon={<Zap className="text-brand-600" size={32} />}
                            title="AI-Powered Matching"
                            description="Our proprietary Gemini logic pairs your specific needs with the perfect manufacturing partner."
                        />
                    </div>
                </div>
            </section>

            {/* Trust Bar */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-wrap justify-between items-center opacity-40 grayscale gap-8 md:gap-4">
                        <div className="text-lg font-bold">SA MANUFACTURING ASSOC</div>
                        <div className="text-lg font-bold">RETAIL HUB SA</div>
                        <div className="text-lg font-bold">B2B NETWORK</div>
                        <div className="text-lg font-bold">GROWTH LAB</div>
                        <div className="text-lg font-bold">CAPE EXPORT</div>
                    </div>
                </div>
            </section>
        </div>
    );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="mb-6 p-3 bg-brand-50 rounded-xl inline-block">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">{title}</h3>
            <p className="text-slate-600 leading-relaxed">{description}</p>
        </div>
    );
}
