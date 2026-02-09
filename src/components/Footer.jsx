import React from 'react';
import { Code2, Github, Twitter, Linkedin, Mail, Facebook, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Info */}
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="p-2 bg-[#880808] rounded-lg">
                                <Code2 className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold text-white">Fakhri IT Services</span>
                        </div>
                        <p className="text-slate-400 mb-6 leading-relaxed">
                            Empowering businesses with cutting-edge digital solutions. Helping Amazon Sellers Grow With End-to-End Account Management, Product Optimization, and Advertising Solutions.
                        </p>
                        <div className="flex gap-4">
                            <a href="https://www.instagram.com/fakhri_it_services/" className="p-2 bg-slate-800 rounded-lg hover:bg-[#880808] transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="https://www.facebook.com/fakhriitservices/" className="p-2 bg-slate-800 rounded-lg hover:bg-[#880808] transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="https://www.linkedin.com/company/fakhri-it-services-india-pvt-ltd/posts/?feedView=all" className="p-2 bg-slate-800 rounded-lg hover:bg-[#880808] transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-6">Company</h3>
                        <ul className="space-y-4">
                            <li><Link to="/about" className="hover:text-[#880808] transition-colors">About Us</Link></li>
                            <li><Link to="/services" className="hover:text-[#880808] transition-colors">Services</Link></li>
                            <li><Link to="/careers" className="hover:text-[#880808] transition-colors">Careers</Link></li>
                            <li><Link to="/contact" className="hover:text-[#880808] transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-white font-semibold mb-6">Services</h3>
                        <ul className="space-y-4">
                            <li><Link to="/services" className="hover:text-[#880808] transition-colors">Account Setup & Onboarding</Link></li>
                            <li><Link to="/services" className="hover:text-[#880808] transition-colors">Listing & Catalog Mgmt</Link></li>
                            <li><Link to="/services" className="hover:text-[#880808] transition-colors">PPC Advertising</Link></li>
                            <li><Link to="/services" className="hover:text-[#880808] transition-colors">FBA Setup & Mgmt</Link></li>
                            <li><Link to="/services" className="hover:text-[#880808] transition-colors">Account Reinstatement</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <Mail className="w-5 h-5 text-[#880808]  mt-1" />
                                <span>info@fakhriitservices.com</span>
                            </li>
                            <li className="text-slate-400">
                                2 floor, plot 2, BDA colony, kohefiza, Bhopal, Madhya Pradesh 462038
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} Fakhri IT Pvt Ltd. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-slate-500">
                        <a href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-indigo-400 transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
