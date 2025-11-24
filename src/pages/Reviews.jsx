import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const Reviews = () => {
    const reviews = [
        {
            id: 1,
            name: "Sarah Johnson",
            role: "Mom of 2",
            rating: 5,
            text: "My daughter couldn't believe her eyes when she saw herself in the book! The illustrations are beautiful and the story was so touching. Best gift ever!",
            avatar: "S"
        },
        {
            id: 2,
            name: "Michael Chen",
            role: "Dad of 1",
            rating: 5,
            text: "I was skeptical about AI generated stories, but the quality blew me away. The hardcover book feels very premium and the story actually made sense and was engaging.",
            avatar: "M"
        },
        {
            id: 3,
            name: "Emily Davis",
            role: "Aunt",
            rating: 4,
            text: "Got this for my nephew's birthday. He loves space so the space adventure theme was perfect. Shipping was a bit slower than expected but worth the wait.",
            avatar: "E"
        },
        {
            id: 4,
            name: "David Wilson",
            role: "Grandparent",
            rating: 5,
            text: "A wonderful keepsake. I've ordered three different books for my grandchildren and they all love them. The process is so easy.",
            avatar: "D"
        },
        {
            id: 5,
            name: "Jessica Martinez",
            role: "Mom of 3",
            rating: 5,
            text: "The 'Super Hero' theme is fantastic! My son sleeps with his book every night. Thank you MagicTales for making reading so fun for him.",
            avatar: "J"
        },
        {
            id: 6,
            name: "Tom Baker",
            role: "Dad",
            rating: 5,
            text: "Incredible technology. The likeness in the cartoons is surprisingly good. Highly recommend for a unique gift.",
            avatar: "T"
        }
    ];

    return (
        <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-slate-900 mb-4">What Parents Are Saying</h1>
                    <div className="flex items-center justify-center space-x-2 mb-4">
                        <div className="flex text-yellow-400">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} className="w-6 h-6 fill-current" />
                            ))}
                        </div>
                        <span className="text-xl font-bold text-slate-800">4.9/5</span>
                        <span className="text-slate-500">(2,000+ reviews)</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 rounded-full bg-pastel-blue/30 flex items-center justify-center text-slate-700 font-bold text-xl">
                                        {review.avatar}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900">{review.name}</h3>
                                        <p className="text-xs text-slate-500">{review.role}</p>
                                    </div>
                                </div>
                                <Quote className="w-8 h-8 text-pastel-pink/50" />
                            </div>

                            <div className="flex text-yellow-400 mb-4">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-current" />
                                ))}
                            </div>

                            <p className="text-slate-600 leading-relaxed">"{review.text}"</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Reviews;
