import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Upload, Wand2, Book } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroBook from '../assets/magical-book.png';
import avatar1 from '../assets/avatar-1.png';
import avatar2 from '../assets/avatar-2.png';
import avatar3 from '../assets/avatar-3.png';
import avatar4 from '../assets/avatar-4.png';

const Home = () => {
    return (
        <div className="pt-16">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-b from-pastel-pink/30 to-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                                Turn Your Child into the <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">Hero</span> of Their Own Story
                            </h1>
                            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                                Create magical, personalized storybooks where your child is the main character.
                                Powered by AI, designed with love.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link to="/create" className="btn-primary flex items-center justify-center gap-2 text-lg">
                                    Create Your Story <ArrowRight className="h-5 w-5" />
                                </Link>
                                <Link to="/pricing" className="btn-secondary flex items-center justify-center text-lg">
                                    View Pricing
                                </Link>
                            </div>
                            <div className="mt-8 flex items-center gap-4 text-sm text-slate-500">
                                <div className="flex -space-x-2">
                                    {[avatar1, avatar2, avatar3, avatar4].map((avatar, i) => (
                                        <img
                                            key={i}
                                            src={avatar}
                                            alt={`Parent ${i + 1}`}
                                            className="w-8 h-8 rounded-full border-2 border-white object-cover"
                                        />
                                    ))}
                                </div>
                                <p>Loved by 10,000+ parents</p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative"
                        >
                            {/* 3D Book Preview Image */}
                            <div className="aspect-[4/3] relative transform rotate-3 hover:rotate-0 transition-transform duration-500">
                                <img
                                    src={heroBook}
                                    alt="Magical Story Book"
                                    className="w-full h-full object-cover rounded-3xl shadow-2xl border-8 border-white"
                                />
                                {/* Decorative elements */}
                                <div className="absolute -top-10 -right-10 w-40 h-40 bg-pastel-yellow rounded-full blur-3xl opacity-50 -z-10" />
                                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-pastel-pink rounded-full blur-3xl opacity-50 -z-10" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">How MagicTales Works</h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Three simple steps to create a keepsake that will be cherished forever.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Upload className="h-8 w-8 text-pink-500" />,
                                title: "Upload Photo",
                                desc: "Upload a clear photo of your child. Our AI analyzes their features to create a cartoon avatar.",
                                color: "bg-pastel-pink"
                            },
                            {
                                icon: <Wand2 className="h-8 w-8 text-purple-500" />,
                                title: "Generate Magic",
                                desc: "Choose a theme and let our AI weave a unique story featuring your child as the hero.",
                                color: "bg-pastel-purple"
                            },
                            {
                                icon: <Book className="h-8 w-8 text-blue-500" />,
                                title: "Preview & Print",
                                desc: "Read the story, customize details, and order a high-quality printed book or digital copy.",
                                color: "bg-pastel-blue"
                            }
                        ].map((step, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -10 }}
                                className="card text-center relative overflow-hidden group"
                            >
                                <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                                    {step.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
