import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonial = ({ name, role, content, image, rating = 5 }) => {
    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative">
            <Quote className="absolute top-8 right-8 w-8 h-8 text-indigo-100" />
            <div className="flex gap-1 mb-6">
                {[...Array(rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
            </div>
            <p className="text-slate-600 mb-8 leading-relaxed relative z-10">"{content}"</p>
            <div className="flex items-center gap-4">
                <img
                    src={image || `https://ui-avatars.com/api/?name=${name}&background=880808&color=fff`}
                    alt={name}
                    className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                    <h4 className="font-bold text-slate-900">{name}</h4>
                    <p className="text-sm text-slate-500">{role}</p>
                </div>
            </div>
        </div>
    );
};

export default Testimonial;
