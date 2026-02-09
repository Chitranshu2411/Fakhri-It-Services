import React, { useState } from 'react';
import { ArrowRight, Code, Smartphone, Cloud, Shield, UserPlus, List, Megaphone, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Testimonial from '../components/Testimonial';
import FAQ from '../components/FAQ';
import AmazonTrustSection from '../components/AmazonTrustSection';

const Home = () => {
    const [selectedService, setSelectedService] = useState(null);

    const services = [
        {
            icon: UserPlus,
            title: "Account Setup & Onboarding",
            shortDesc: "Start your Amazon store with complete registration, documentation & compliance setup.",
            learnMore: "We handle full seller onboarding including account creation, GST verification, brand/category approval, marketplace setup, bank verification, shipping settings, and business profile optimization. You get a fully configured account ready to list products and start selling."
        },
        {
            icon: List,
            title: "Listing & Catalog Management",
            shortDesc: "High-quality product listings that increase visibility & conversions.",
            learnMore: "Includes SEO-optimized titles, bullet points, descriptions, keywords, attributes, backend keywords, variation creation, and catalog cleanup. Ensures your products meet Amazon guidelines and rank higher in organic search results."
        },
        {
            icon: Megaphone,
            title: "PPC Management",
            shortDesc: "Smart ads that reduce ACOS & maximize sales with strategic campaigns.",
            learnMore: "Includes Sponsored Products, Sponsored Brands, Sponsored Display, keyword research, negative keywords, bid optimization, campaign structuring, daily monitoring, reporting, and continuous performance optimization to scale sales profitably."
        }
    ];

    const testimonials = [
        {
            name: "Ami Jivdaya",
            role: "India",
            content: "“Highly professional team with quick response and transparent reporting. They deliver what they promise!”",
            rating: 5
        },
        {
            name: "Pancraft",
            role: "India",
            content: "“Creative team with deep Amazon knowledge. Their strategies gave my brand real visibility and trust!”",
            rating: 5
        },
        {
            name: "Forgesy",
            role: "India",
            content: "“Their designs, communication, and strategy are top-notch. A true partner for long-term growth!”",
            rating: 5
        },
        {
            name: "Jawsons",
            role: "India",
            content: "“From listings to ads, everything was managed perfectly. I finally saw consistent sales growth on Amazon!”",
            rating: 5
        },
        {
            name: "GTS",
            role: "India",
            content: "“Fakhri It Services helped me scale my Amazon store effortlessly. Their team truly understands eCommerce growth!”",
            rating: 5
        }
    ];

    const faqs = [
        {
            question: "What is Fakhri’s onboarding process for Amazon sellers?",
            answer: "At Fakhri, we provide a hassle-free, no-cost onboarding service to get your Amazon store up and running. The process includes creating your Amazon seller account, setting up your store, and optimizing your product listings. We take care of everything from the ground up, ensuring that your store is fully prepared to start selling with the right setup and optimized for success. Our goal is to make your entry into the Amazon marketplace as seamless as possible, without any hidden fees or complicated steps."
        },
        {
            question: "How much do your services cost?",
            answer: "Our onboarding services are completely free. This includes account setup, product listing optimization, and initial guidance on how to start selling on Amazon. Once your store is up and running, we also offer additional paid services like PPC campaign management, advanced SEO optimization, and inventory management. All costs are discussed upfront, ensuring full transparency with no hidden fees. We prioritize long-term partnerships and ensure that your business gets the support it needs without any unnecessary financial burden during the initial phase."
        },
        {
            question: "Can Fakhri assist with FBA (Fulfillment by Amazon)?",
            answer: "Yes! We help sellers set up Fulfillment by Amazon (FBA), which is a convenient way to handle storage, packing, and shipping. With FBA, you can focus on growing your business while Amazon takes care of the logistics. We guide you through the process of sending your products to Amazon's fulfillment centers, ensure your inventory is managed efficiently, and assist with optimizing FBA-related aspects to increase profitability. Fakhri’s experts will ensure that FBA works seamlessly within your business strategy, giving you a competitive edge on Amazon."
        },
        {
            question: "What type of ongoing support do you provide after onboarding?",
            answer: "Fakhri offers continuous support to ensure your Amazon store continues to grow and perform well. Once your store is set up, we provide ongoing consultation and guidance to help you optimize sales, handle inventory management, run PPC campaigns, and resolve any issues that may arise. We also offer performance tracking to evaluate how well your listings are doing and provide recommendations for improvements. Whether it's technical support, strategy adjustments, or product promotion, Fakhri’s team remains available to help you every step of the way, ensuring that your Amazon business stays on track and thrives."
        }
    ];

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 overflow-hidden">
                {/* Video Background */}
                <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute top-1/2 left-1/2 min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 object-cover"
                    >
                        <source src="src/assets/images/138076-768307870.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>

                    {/* Gradient Overlay for Readability */}
                    <div className="absolute inset-0 bg-gradient-to-l from-slate-900/90 via-slate-900/50 to-transparent"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto">
                        <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-8 leading-tight">
                            Your Ultimate  <br></br><span className="text-[#ff4d4d]"> Amazon Growth Partner</span>
                        </h1>
                        <p className="text-xl text-slate-200 mb-10 leading-relaxed">
                            We help you launch, manage, and scale your Amazon store—complete account setup, listing optimization, PPC ads, FBA & inventory support, and long-term growth strategy.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/contact">
                                <Button variant="primary" className="px-8 py-4 text-lg w-full sm:w-auto bg-[#880808] hover:bg-[#660606] border-none text-white">
                                    Start Your Project
                                </Button>
                            </Link>
                            <Link to="/services">
                                <Button variant="outline" className="px-8 py-4 text-lg w-full sm:w-auto text-white border-white hover:bg-white hover:text-[#880808]">
                                    Explore Services
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <AmazonTrustSection />

            {/* Services Section */}
            <section className="pt-4 pb-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Expertise</h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            We help brands scale on Amazon with expert account management, catalog optimization, PPC advertising, and complete e-commerce support.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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

                    <div className="mt-12 text-center">
                        <Link to="/services">
                            <Button variant="outline" className="px-8 py-3 bg-[#880808] text-white hover:bg-[#660606] border-none">
                                View All Services
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-24 bg-slate-50 overflow-hidden">
                <style>{`
                    @keyframes marquee-slow {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-50%); }
                    }
                    .animate-marquee-slow {
                        animation: marquee-slow 40s linear infinite;
                    }
                    .animate-marquee-slow:hover {
                        animation-play-state: paused;
                    }
                `}</style>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
                    <div className="text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Client Success Stories</h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Don't just take our word for it. Here's what our clients have to say about working with us.
                        </p>
                    </div>
                </div>

                <div className="relative w-full">
                    {/* Gradient Masks */}
                    <div className="absolute top-0 left-0 z-10 h-full w-24 bg-gradient-to-r from-slate-50 to-transparent pointer-events-none"></div>
                    <div className="absolute top-0 right-0 z-10 h-full w-24 bg-gradient-to-l from-slate-50 to-transparent pointer-events-none"></div>

                    {/* Marquee Container */}
                    <div className="flex w-full overflow-hidden py-10">
                        <div className="animate-marquee-slow flex flex-nowrap items-stretch gap-8 w-max px-4">
                            {/* First Set */}
                            {testimonials.map((testimonial, index) => (
                                <div key={`t1-${index}`} className="w-[400px] flex-shrink-0">
                                    <Testimonial {...testimonial} />
                                </div>
                            ))}
                            {/* Duplicate Set */}
                            {testimonials.map((testimonial, index) => (
                                <div key={`t2-${index}`} className="w-[400px] flex-shrink-0">
                                    <Testimonial {...testimonial} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
                            <p className="text-lg text-slate-600 mb-8">
                                Find answers to common questions about our services, process, and pricing.
                                Can't find what you're looking for? Contact us directly.
                            </p>
                            <Link to="/contact">
                                <Button variant="primary">Contact Support</Button>
                            </Link>
                        </div>
                        <FAQ items={faqs} />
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

            {/* CTA Section */}
            <section className="py-24 bg-[#880808] relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
                    <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
                        Let's discuss your project and how we can help you achieve your digital goals.
                    </p>
                    <Link to="/contact">
                        <Button variant="white" className="px-8 py-4 text-lg">
                            Get a Free Consultation
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
