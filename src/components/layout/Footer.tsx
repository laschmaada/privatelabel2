import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-slate-50 border-t border-slate-200 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center space-x-2 mb-4">
                            <div className="w-6 h-6 bg-brand-600 rounded flex items-center justify-center">
                                <span className="text-white font-bold text-sm">L</span>
                            </div>
                            <span className="text-lg font-bold text-slate-900 tracking-tight">
                                LabelBridge<span className="text-brand-600">SA</span>
                            </span>
                        </Link>
                        <p className="text-sm text-slate-500 max-w-xs">
                            Connecting South African seeker requirements with world-class local manufacturers.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Platform</h3>
                        <ul className="space-y-2">
                            <li><Link href="/directory" className="text-sm text-slate-600 hover:text-brand-600 transition-colors">Supplier Directory</Link></li>
                            <li><Link href="/match-me" className="text-sm text-slate-600 hover:text-brand-600 transition-colors">Match Me Tool</Link></li>
                            <li><Link href="/verification" className="text-sm text-slate-600 hover:text-brand-600 transition-colors">Verification Process</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Company</h3>
                        <ul className="space-y-2">
                            <li><Link href="/about" className="text-sm text-slate-600 hover:text-brand-600 transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="text-sm text-slate-600 hover:text-brand-600 transition-colors">Contact</Link></li>
                            <li><Link href="/privacy" className="text-sm text-slate-600 hover:text-brand-600 transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Support</h3>
                        <ul className="space-y-2">
                            <li><Link href="/faq" className="text-sm text-slate-600 hover:text-brand-600 transition-colors">FAQ</Link></li>
                            <li><Link href="/support" className="text-sm text-slate-600 hover:text-brand-600 transition-colors">Help Center</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                    <p>© {new Date().getFullYear()} LabelBridge SA. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <span>Built for the SA B2B Ecosystem</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
