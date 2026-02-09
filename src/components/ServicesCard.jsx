import React from 'react';
import { ArrowRight } from 'lucide-react';

const ServicesCard = ({ icon: Icon, title, description, link }) => {
    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border- group">
            <div className="w-14 h-14 bg- rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#880808] transition-colors duration-300">
                <Icon className="w-7 h-7 text-[#880808] group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
            <p className="text-slate-900 mb-6 leading-relaxed">{description}</p>
            {link && (
                <a href={link} className="inline-flex items-center text-[#880808] font-medium hover:text-[#880808] transition-colors">
                    Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
            )}
        </div>
    );
};

export default ServicesCard;
