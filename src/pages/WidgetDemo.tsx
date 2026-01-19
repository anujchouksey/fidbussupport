import { ChatWidget } from '../components/widget/ChatWidget';
import { Button } from '../components/ui/Button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function WidgetDemo() {
    return (
        <div className="relative min-h-screen bg-white font-sans text-slate-900 overflow-y-auto">
            {/* Navigation */}
            <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
                <div className="text-2xl font-bold tracking-tight text-slate-900">FidBus<span className="text-indigo-600">.fidlogic.com</span></div>
                <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
                    <a href="#" className="hover:text-indigo-600">Products</a>
                    <a href="#" className="hover:text-indigo-600">Solutions</a>
                    <a href="#" className="hover:text-indigo-600">Pricing</a>
                    <a href="#" className="hover:text-indigo-600">Resources</a>
                </div>
                <div className="flex space-x-4">
                    <Button variant="ghost">Sign In</Button>
                    <Button className="bg-slate-900 hover:bg-slate-800 text-white">Get Started</Button>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="px-6 py-20 lg:py-32 max-w-7xl mx-auto w-full text-center">
                <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-6">
                    Build closer relationships <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">with your customers</span>
                </h1>
                <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
                    The world's most loved customer support platform. Provide support that is personal, fast, and remarkably easy.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
                    <Button size="lg" className="h-14 px-8 text-lg bg-indigo-600 hover:bg-indigo-700">
                        Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <Button variant="outline" size="lg" className="h-14 px-8 text-lg">View Demo</Button>
                </div>
            </header>

            {/* Features Grid */}
            <section className="bg-slate-50 py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[
                            { title: "Omnichannel Support", desc: "Connect with customers across email, chat, phone, and social media from one place." },
                            { title: "Automated Workflows", desc: "Save time by automating repetitive tasks and routing tickets to the right agents." },
                            { title: "Self-Service Portals", desc: "Empower customers to help themselves with a knowledge base and community forums." }
                        ].map((feature, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                                <div className="h-12 w-12 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 mb-6">
                                    <CheckCircle2 className="h-6 w-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-400 py-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <p>&copy; 2026 FidLogic LLC. All rights reserved.</p>
                </div>
            </footer>

            {/* The Widget */}
            <ChatWidget title="FidBus Support" subtitle="Connected to fidbus.fidlogic.com" brandColor="bg-indigo-600" />
        </div>
    );
}
