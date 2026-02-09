import React, { useState } from 'react';
import {
    UserPlus, List, Image, Megaphone, Rocket, Package, Truck, Search,
    Tag, Camera, MessageSquare, Activity, FileWarning, Shield, BarChart2, Calculator,
    CheckCircle, ArrowRight, X
} from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const Services = () => {
    const [selectedService, setSelectedService] = useState(null);

    const services = [
        {
            icon: UserPlus,
            title: "Amazon Account Setup & Onboarding",
            shortDesc: "Start your Amazon store with complete registration, documentation & compliance setup.",
            learnMore: "We handle full seller onboarding including account creation, GST verification, brand/category approval, marketplace setup, bank verification, shipping settings, and business profile optimization. You get a fully configured account ready to list products and start selling."
        },
        {
            icon: List,
            title: "Product Listing & Catalog Management",
            shortDesc: "High-quality product listings that increase visibility & conversions.",
            learnMore: "Includes SEO-optimized titles, bullet points, descriptions, keywords, attributes, backend keywords, variation creation, and catalog cleanup. Ensures your products meet Amazon guidelines and rank higher in organic search results."
        },
        {
            icon: Image,
            title: "A+ Content & Brand Store Design",
            shortDesc: "Premium visuals & brand storytelling for higher engagement.",
            learnMore: "We create A+ modules, comparison charts, lifestyle images, infographics, and custom storefront pages that highlight your brand identity. Enhances customer trust and boosts conversion rates significantly."
        },
        {
            icon: Megaphone,
            title: "Amazon Advertising (PPC) Management",
            shortDesc: "Smart ads that reduce ACOS & maximize sales.",
            learnMore: "Includes Sponsored Products, Sponsored Brands, Sponsored Display, keyword research, negative keywords, bid optimization, campaign structuring, daily monitoring, reporting, and continuous performance optimization to scale sales profitably."
        },
        {
            icon: Rocket,
            title: "Product Launch Services",
            shortDesc: "Launch new products with maximum visibility & strong ranking signals.",
            learnMore: "Covers market research, keyword targeting, listing enhancement, PPC launch strategy, deals/coupons support, competitor mapping, and complete product lifecycle planning to ensure a successful, high-ranking launch."
        },
        {
            icon: Package,
            title: "Inventory & Order Management",
            shortDesc: "Avoid stockouts & improve operational accuracy.",
            learnMore: "We monitor stock levels, forecast demand, sync FBA inventory, manage order flow, optimize storage fees, and reduce stranded inventory. Ensures you never lose sales due to out-of-stock issues."
        },
        {
            icon: Truck,
            title: "FBA Setup & Management",
            shortDesc: "Streamlined FBA operations for faster delivery and better Buy Box chances.",
            learnMore: "Includes FBA registration, shipment creation, box-content setup, label management, warehouse coordination, inbound support, and replenishment planning. Helps maximize FBA benefits and reduce logistic errors."
        },
        {
            icon: Search,
            title: "Amazon SEO & Keyword Optimization",
            shortDesc: "Rank your products higher using data-driven keywords.",
            learnMore: "Includes keyword clustering, backend keyword optimization, indexing checks, competitor keyword mapping, and Amazon-specific SEO techniques to increase organic traffic and improve search rankings."
        },
        {
            icon: Tag,
            title: "Pricing & Profitability Strategy",
            shortDesc: "Smart pricing techniques to win the Buy Box and improve margins.",
            learnMore: "We analyze competitor pricing, margin calculations, marketplace fees, dynamic pricing opportunities, and Amazon algorithms to build a profitable pricing model for long-term growth."
        },
        {
            icon: Camera,
            title: "Imaging & Product Photoshoot",
            shortDesc: "High-quality product photos that align with Amazon guidelines.",
            learnMore: "Lifestyle photography, white-background images, infographics, 3D renders, packaging shots, and editing for maximum conversion. Visuals designed to meet Amazon’s technical and branding requirements."
        },
        {
            icon: MessageSquare,
            title: "Customer Feedback & Review Management",
            shortDesc: "Improve ratings & manage customer experience better.",
            learnMore: "Includes review tracking, automated follow-ups, customer communication support, negative review handling strategies, and compliance-safe review improvement techniques."
        },
        {
            icon: Activity,
            title: "Account Health Monitoring",
            shortDesc: "Keep your Amazon account safe from suspensions.",
            learnMore: "We monitor ODR, late shipment rate, cancellation rate, return rate, policy violations, suppression, listing issues, and warnings. Early detection + corrective actions help maintain a healthy seller account."
        },
        {
            icon: FileWarning,
            title: "POA & Account Reinstatement",
            shortDesc: "Professional help to restore suspended accounts or listings.",
            learnMore: "We draft detailed Plans of Action (POA), identify root causes, prepare preventive measures, handle appeal submissions, compliance documentation, and communicate with Amazon to reinstate your account or listings."
        },
        {
            icon: Shield,
            title: "Brand Registry & Brand Protection",
            shortDesc: "Protect your brand and unlock premium features.",
            learnMore: "Assistance with Amazon Brand Registry, trademark support, infringement handling, unauthorized seller control, and protection from hijackers. Unlocks features like A+ content, sponsored brands, and brand store."
        },
        {
            icon: BarChart2,
            title: "Advertising & Sales Performance Reporting",
            shortDesc: "Monthly reports with clear insights and growth strategy.",
            learnMore: "Includes campaign reports, listing performance audits, competitor analysis, revenue breakdown, keyword performance tracking, and monthly advisory to improve overall account performance."
        },
        {
            icon: Calculator,
            title: "Reconciliation & Financial Analysis",
            shortDesc: "Check Amazon payments, fees & recover your money.",
            learnMore: "We audit Amazon fees, refunds, returns, FBA charges, lost inventory claims, incorrect fee recovery, and settlement issues to ensure every rupee owed is returned to your seller account."
        }
    ];

    return (
        <div className="bg-slate-50 min-h-screen pt-20">
            {/* Header */}
            <section className="relative bg-slate-900 py-24 px-4 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/90"></div>
                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
                        Our <span className="text-[#ff4d4d]">Services</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
                        End-to-end Amazon solutions designed to scale your business. From setup to expansion, we've got you covered.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className="group bg-white rounded-2xl shadow-lg border border-slate-100 p-8 flex flex-col h-[360px] cursor-default transition-all duration-300 hover:border-[#880808] hover:shadow-2xl"
                            >
                                <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center mb-6 transition-colors group-hover:bg-[#880808]">
                                    <service.icon className="w-7 h-7 text-[#880808] transition-colors group-hover:text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-4 leading-tight">{service.title}</h3>
                                <p className="text-slate-600 leading-relaxed font-medium mb-4 line-clamp-3">
                                    {service.shortDesc}
                                </p>
                                <div className="mt-auto pt-6">
                                    <button
                                        onClick={() => setSelectedService(service)}
                                        className="inline-flex items-center text-[#880808] font-bold hover:underline"
                                    >
                                        Read More <ArrowRight className="w-4 h-4 ml-2" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Modal for Service Details */}
            {selectedService && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedService(null)}></div>
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl relative z-10 overflow-hidden animate-in fade-in zoom-in duration-300">
                        <div className="bg-[#880808] p-6 text-white flex justify-between items-start">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                                    <selectedService.icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold pr-8">{selectedService.title}</h3>
                            </div>
                            <button
                                onClick={() => setSelectedService(null)}
                                className="text-white/80 hover:text-white hover:bg-white/20 p-2 rounded-full transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="p-8">
                            <h4 className="text-lg font-semibold text-slate-900 mb-3">Overview</h4>
                            <p className="text-slate-600 text-lg leading-relaxed mb-6">
                                {selectedService.shortDesc}
                            </p>

                            <h4 className="text-lg font-semibold text-slate-900 mb-3">What We Offer</h4>
                            <p className="text-slate-700 leading-relaxed bg-slate-50 p-6 rounded-xl border border-slate-100">
                                {selectedService.learnMore}
                            </p>

                            <div className="mt-8 flex justify-end">
                                <Link to="/contact">
                                    <Button variant="primary" className="px-6 py-3">
                                        Enquire About This Service
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* CTA */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="bg-slate-50 rounded-3xl p-10 md:p-16 border border-slate-100 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-red-50 rounded-full blur-3xl opacity-50"></div>
                        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-50"></div>

                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Need a Custom Strategy?</h2>
                            <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
                                We understand that every business is unique. Contact us today to discuss your specific goals and get a tailored growth plan.
                            </p>
                            <Link to="/contact">
                                <Button variant="primary" className="px-10 py-4 text-lg shadow-xl shadow-red-100">
                                    Get a Free Consultation
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
