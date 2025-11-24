import React from 'react';
import { Check, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Pricing = () => {
    const plans = [
        {
            name: 'Digital',
            price: '14.99',
            description: 'Perfect for tablet reading',
            features: [
                'High-quality PDF download',
                'Personalized story & avatar',
                'Instant delivery',
                'Shareable link'
            ],
            color: 'bg-pastel-blue',
            popular: false
        },
        {
            name: 'Hardcover',
            price: '39.99',
            description: 'A keepsake to cherish forever',
            features: [
                'Premium hardcover book',
                'Includes Digital version',
                'High-quality paper',
                'Free shipping',
                'Gift wrapping available'
            ],
            color: 'bg-pastel-pink',
            popular: true
        },
        {
            name: 'Softcover',
            price: '29.99',
            description: 'Durable and kid-friendly',
            features: [
                'Glossy softcover book',
                'Includes Digital version',
                'Standard shipping',
                'Durable binding'
            ],
            color: 'bg-pastel-purple',
            popular: false
        }
    ];

    return (
        <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-slate-900 mb-4">Simple, Transparent Pricing</h1>
                    <p className="text-xl text-slate-600">Choose the perfect format for your magical story.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden flex flex-col ${plan.popular ? 'ring-4 ring-pastel-pink ring-opacity-50 transform md:-translate-y-4' : ''}`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 right-0 bg-pastel-pink text-slate-800 text-xs font-bold px-3 py-1 rounded-bl-xl">
                                    MOST POPULAR
                                </div>
                            )}

                            <div className={`p-8 ${plan.color} bg-opacity-20`}>
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                                <p className="text-slate-600 text-sm mb-6">{plan.description}</p>
                                <div className="flex items-baseline">
                                    <span className="text-4xl font-bold text-slate-900">${plan.price}</span>
                                    <span className="text-slate-500 ml-1">/book</span>
                                </div>
                            </div>

                            <div className="p-8 flex-grow">
                                <ul className="space-y-4 mb-8">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-start">
                                            <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                                            <span className="text-slate-600 text-sm">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-8 pt-0">
                                <button className={`w-full py-3 rounded-xl font-bold transition-all ${plan.popular ? 'bg-pastel-pink hover:bg-pink-200 text-slate-800 shadow-md' : 'bg-slate-100 hover:bg-slate-200 text-slate-800'}`}>
                                    Choose {plan.name}
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <p className="text-slate-500 text-sm">
                        All plans come with a 100% satisfaction guarantee. <br />
                        Questions? Contact our support team.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Pricing;
