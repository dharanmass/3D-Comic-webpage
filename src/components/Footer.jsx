import React from 'react';
import { Facebook, Twitter, Instagram, Mail, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <span className="font-bold text-xl text-slate-800 mb-4 block">MagicTales</span>
                        <p className="text-slate-500 text-sm">
                            Creating magical moments for children through the power of AI storytelling.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold text-slate-800 mb-4">Product</h3>
                        <ul className="space-y-2 text-sm text-slate-500">
                            <li><a href="#" className="hover:text-slate-900">Features</a></li>
                            <li><a href="#" className="hover:text-slate-900">Pricing</a></li>
                            <li><a href="#" className="hover:text-slate-900">Examples</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-slate-800 mb-4">Company</h3>
                        <ul className="space-y-2 text-sm text-slate-500">
                            <li><a href="#" className="hover:text-slate-900">About Us</a></li>
                            <li><a href="#" className="hover:text-slate-900">Contact</a></li>
                            <li><a href="#" className="hover:text-slate-900">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-slate-900">Terms of Service</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-slate-800 mb-4">Connect</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="text-slate-400 hover:text-pastel-pink transition-colors">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-pastel-blue transition-colors">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-pastel-purple transition-colors">
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-pastel-green transition-colors">
                                <Mail className="h-5 w-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-slate-400 text-sm mb-4 md:mb-0">
                        © 2025 MagicTales. All rights reserved.
                    </p>
                    <p className="text-slate-400 text-sm flex items-center">
                        Made with <Heart className="h-4 w-4 text-red-400 mx-1 fill-current" /> for kids everywhere
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
