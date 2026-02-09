import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQItem = ({ question, answer, isOpen, onClick }) => {
    return (
        <div className="border-b border-slate-200 last:border-0">
            <button
                className="w-full py-6 flex justify-between items-center text-left focus:outline-none"
                onClick={onClick}
            >
                <span className="text-lg font-medium text-slate-900">{question}</span>
                {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-indigo-600" />
                ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                )}
            </button>
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 mb-6' : 'max-h-0 opacity-0'
                    }`}
            >
                <p className="text-slate-600 leading-relaxed">{answer}</p>
            </div>
        </div>
    );
};

const FAQ = ({ items }) => {
    const [openIndex, setOpenIndex] = useState(-1);

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
            {items.map((item, index) => (
                <FAQItem
                    key={index}
                    question={item.question}
                    answer={item.answer}
                    isOpen={index === openIndex}
                    onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
                />
            ))}
        </div>
    );
};

export default FAQ;
