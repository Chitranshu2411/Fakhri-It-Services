import React, { useState, useEffect, useRef } from 'react';
import { Users, Target, Award, Briefcase, Linkedin } from 'lucide-react';

const Counter = ({ end, duration = 2000, suffix = "" }) => {
    const [count, setCount] = useState(0);
    const countRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (countRef.current) {
            observer.observe(countRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let startTime = null;
        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = currentTime - startTime;

            if (progress < duration) {
                // Ease out generic formula
                const percentage = Math.min(progress / duration, 1);
                // element of easeOutQuad
                const ease = 1 - (1 - percentage) * (1 - percentage);

                setCount(Math.floor(ease * end));
                requestAnimationFrame(animate);
            } else {
                setCount(end);
            }
        };

        requestAnimationFrame(animate);
    }, [isVisible, end, duration]);

    return (
        <span ref={countRef}>
            {count}{suffix}
        </span>
    );
};

const About = () => {
    const team = [
        {
            name: "Chitranshu Yadav",
            role: "Team Lead & Founder",
            image: "src/assets/images/team lead.jpg",
            linkedin: "https://www.linkedin.com/in/chitranshu-yadav"
        },
        {
            name: "Atul Bangre",
            role: "Senior Graphic Designer",
            image: "src/assets/images/senior graphic designer.jpg",
            linkedin: ""
        },
        {
            name: "Ankuj Matre",
            role: "Software Engineer",
            image: "src/assets/images/SDE 1.jpg",
            linkedin: ""
        },
        {
            name: "Dishant Yadav",
            role: "Social Media Lead",
            image: "src/assets/images/social media.jpg",
            linkedin: ""
        }
    ];

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative py-16 lg:py-20 overflow-hidden bg-slate-900">
                {/* Background Image & Overlay */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
                        alt="Office Environment"
                        className="w-full h-full object-cover opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-900"></div>
                </div>

                {/* Content */}
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
                    <div className="inline-block p-2 px-6 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                        <span className="text-[#ff4d4d] font-bold tracking-wider uppercase text-sm">Driving Digital Excellence</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight leading-tight">
                        About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d4d] to-[#ff9999]">Fakhri IT</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light mb-8">
                        We empower brands to <span className="text-white font-semibold">dominate on Amazon</span>. From account management to advanced PPC strategies, we are your partners in growth.
                    </p>
                    <div className="max-w-3xl mx-auto w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#880808] rounded-full blur-[128px] opacity-20 pointer-events-none"></div>
                <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-blue-600 rounded-full blur-[128px] opacity-20 pointer-events-none"></div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="bg-indigo-50 p-10 rounded-2xl">
                            <div className="w-12 h-12 bg-[#880808]rounded-lg flex items-center justify-center mb-6">
                                <Target className="w-6 h-6 text-white" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h2>
                            <p className="text-slate-700 leading-relaxed">
                                To empower businesses with cutting-edge technology solutions that enhance efficiency, productivity, and competitiveness in the global market. We strive to deliver excellence in every line of code we write.
                            </p>
                        </div>
                        <div className="bg-indigo-50 p-10 rounded-2xl">
                            <div className="w-12 h-12 bg-[#880808] rounded-lg flex items-center justify-center mb-6">
                                <Award className="w-6 h-6 text-white" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h2>
                            <p className="text-slate-700 leading-relaxed">
                                To be a global leader in IT services, recognized for our innovation, quality, and commitment to client success. We aim to shape the future of digital transformation.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-16 bg-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-5xl md:text-6xl font-bold text-indigo-400 mb-2">
                                <Counter end={8} suffix="+" />
                            </div>
                            <div className="text-lg font-medium text-slate-300">Years Experience</div>
                        </div>
                        <div>
                            <div className="text-5xl md:text-6xl font-bold text-indigo-400 mb-2">
                                <Counter end={450} suffix="+" />
                            </div>
                            <div className="text-lg font-medium text-slate-300">Projects Delivered</div>
                        </div>
                        <div>
                            <div className="text-5xl md:text-6xl font-bold text-indigo-400 mb-2">
                                <Counter end={300} suffix="+" />
                            </div>
                            <div className="text-lg font-medium text-slate-300">Happy Clients</div>
                        </div>
                        <div>
                            <div className="text-5xl md:text-6xl font-bold text-indigo-400 mb-2">
                                <Counter end={50} suffix="+" />
                            </div>
                            <div className="text-lg font-medium text-slate-300">Team Members</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Meet Our Team</h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            The talented individuals behind our success.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {team.map((member, index) => (
                            <div key={index} className="group">
                                <div className="relative overflow-hidden rounded-xl mb-4">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                        <a
                                            href={member.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-white flex items-center gap-2 hover:text-indigo-300 transition-colors"
                                        >
                                            <Linkedin className="w-5 h-5" />
                                            <span className="font-medium">Connect on LinkedIn</span>
                                        </a>
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                                <p className="text-indigo-600">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
