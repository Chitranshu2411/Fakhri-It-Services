import React from 'react';
import { Briefcase, TrendingUp, GraduationCap, FileText, Mail, MapPin, ArrowRight, CheckCircle } from 'lucide-react';
import Button from '../components/Button';

const Careers = () => {
    const roles = [
        {
            title: "E-COMMERCE ASSOCIATE",
            icon: Briefcase,
            description: "Manage Amazon seller accounts, optimize listings, handle inventory, ads, and customer service.",
            action: "View Job Details"
        },
        {
            title: "BUSINESS DEVELOPMENT ASSOCIATE (BDA)",
            icon: TrendingUp,
            description: "Onboard new sellers, manage Amazon seller accounts, and improve store visibility and sales.",
            action: "View Job Details"
        },
        {
            title: "INTERNSHIP",
            icon: GraduationCap,
            description: "Assist in seller account management, work on Amazon listings, PPC ads, customer support, and more.",
            action: "View Internship Details"
        }
    ];

    const steps = [
        {
            number: "01",
            title: "Application",
            description: "Select your desired role and fill out the simple application form to get started.",
            icon: FileText
        },
        {
            number: "02",
            title: "Shortlisting",
            description: "Our team will review your profile. Shortlisted candidates will be contacted via email or WhatsApp.",
            icon: Mail
        },
        {
            number: "03",
            title: "Interview",
            description: "Walk-in interview at our office venue to discuss your future with Fakhri IT.",
            icon: CheckCircle
        }
    ];

    return (
        <div className="pt-20">
            {/* Header Section */}
            <section className="relative bg-slate-900 py-24 px-4 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/90"></div>
                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
                        Join Our <span className="text-[#ff4d4d]">Team</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                        Shape the future of E-commerce. We empower businesses with expert Amazon Seller Account Management and E-commerce Growth strategies.
                    </p>
                </div>
            </section>

            {/* Roles Section */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Open Positions</h2>
                        <div className="w-24 h-1 bg-[#880808] mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {roles.map((role, index) => (
                            <div key={index} className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-100 flex flex-col">
                                <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#880808] transition-colors duration-300">
                                    <role.icon className="w-8 h-8 text-[#880808] group-hover:text-white transition-colors duration-300" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-4">{role.title}</h3>
                                <p className="text-slate-600 mb-8 flex-grow leading-relaxed">
                                    {role.description}
                                </p>
                                <Button variant="outline" className="w-full justify-center group-hover:bg-[#880808] group-hover:text-white group-hover:border-[#880808]">
                                    {role.action} <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Application Process Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How to Apply</h2>
                        <p className="text-lg text-slate-600">Your journey with us begins in three simple steps</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-slate-200 -z-10"></div>

                        {steps.map((step, index) => (
                            <div key={index} className="text-center relative">
                                <div className="w-24 h-24 bg-white border-4 border-[#ff4d4d] rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm z-10 relative">
                                    <step.icon className="w-10 h-10 text-[#880808]" />
                                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-[#880808] rounded-full flex items-center justify-center text-white font-bold text-sm">
                                        {step.number}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                                <p className="text-slate-600 max-w-xs mx-auto">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Branch Highlight */}
            <section className="py-12 bg-slate-50">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-gradient-to-r from-[#880808] to-[#660606] rounded-2xl p-8 md:p-12 text-center text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl"></div>

                        <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative z-10">
                            <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
                                <MapPin className="w-8 h-8 text-white" />
                            </div>
                            <div className="text-left">
                                <h3 className="text-2xl font-bold mb-2">New Branch Open!</h3>
                                <p className="text-lg text-red-100">Our new branch has recently opened in <span className="font-bold text-white">Kohefiza, Bhopal (M.P.)</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-white text-center">
                <div className="max-w-3xl mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Ready to Make an Impact?</h2>
                    <p className="text-xl text-slate-600 mb-10">
                        Join a team that values innovation, growth, and excellence. We can't wait to meet you.
                    </p>
                    <Button variant="primary" className="px-10 py-4 text-xl shadow-xl shadow-red-200">
                        Apply Now
                    </Button>
                </div>
            </section>
        </div>
    );
};

export default Careers;
