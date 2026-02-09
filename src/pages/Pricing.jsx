import React from 'react';
import PricingCard from '../components/PricingCard';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const Pricing = () => {
    const plans = [
        {
            title: "Starter",
            price: "999",
            features: [
                "Basic Web Presence",
                "5 Pages Website",
                "Mobile Responsive Design",
                "Contact Form Integration",
                "1 Month Support"
            ],
            recommended: false
        },
        {
            title: "Professional",
            price: "2499",
            features: [
                "Advanced Web Application",
                "CMS Integration",
                "SEO Optimization",
                "Performance Tuning",
                "Social Media Integration",
                "3 Months Support"
            ],
            recommended: true
        },
        {
            title: "Enterprise",
            price: "4999",
            features: [
                "Custom Software Solution",
                "Cloud Infrastructure Setup",
                "Advanced Security Features",
                "API Integration",
                "Priority 24/7 Support",
                "Dedicated Project Manager"
            ],
            recommended: false
        }
    ];

    return (
        <div className="bg-slate-50 min-h-screen py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Simple, Transparent Pricing</h1>
                    <p className="text-xl text-slate-600">
                        Choose the perfect plan for your business needs. No hidden fees.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
                    {plans.map((plan, index) => (
                        <PricingCard key={index} {...plan} />
                    ))}
                </div>

                <div className="bg-white rounded-2xl p-10 shadow-sm border border-slate-100 text-center max-w-4xl mx-auto">
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">Need a Custom Quote?</h2>
                    <p className="text-slate-600 mb-8">
                        Have a large project or specific requirements? We offer custom pricing packages tailored to your needs.
                    </p>
                    <Link to="/contact">
                        <Button variant="primary" className="px-8 py-3">
                            Contact Sales
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Pricing;
