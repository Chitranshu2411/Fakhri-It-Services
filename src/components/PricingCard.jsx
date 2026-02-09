import React from 'react';
import { Check } from 'lucide-react';
import Button from './Button';

const PricingCard = ({ title, price, features, recommended, period = '/mo' }) => {
    return (
        <div className={`relative p-8 rounded-2xl transition-all duration-300 ${recommended
            ? 'bg-[#880808] text-white shadow-xl scale-105 z-10'
            : 'bg-white text-slate-900 shadow-sm border border-slate-100 hover:shadow-lg'
            }`}>
            {recommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#880808] text-white px-4 py-1 rounded-full text-sm font-medium shadow-sm">
                    Recommended
                </div>
            )}
            <h3 className={`text-xl font-bold mb-2 ${recommended ? 'text-white' : 'text-slate-900'}`}>
                {title}
            </h3>
            <div className="flex items-baseline mb-8">
                <span className="text-4xl font-bold">$</span>
                <span className="text-5xl font-bold tracking-tight">{price}</span>
                <span className={`ml-2 text-sm ${recommended ? 'text-[#880808]' : 'text-slate-500'}`}>
                    {period}
                </span>
            </div>
            <ul className="space-y-4 mb-8">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <Check className={`w-5 h-5 flex-shrink-0 ${recommended ? 'text-[#880808]' : 'text-[#880808]'}`} />
                        <span className={`text-sm ${recommended ? 'text-[#880808]' : 'text-slate-600'}`}>
                            {feature}
                        </span>
                    </li>
                ))}
            </ul>
            <Button
                variant={recommended ? 'white' : 'outline'}
                className="w-full justify-center"
            >
                Get Started
            </Button>
        </div>
    );
};

export default PricingCard;
