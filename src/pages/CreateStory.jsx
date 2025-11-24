import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Wand2, Sparkles, Image as ImageIcon, Check } from 'lucide-react';
import Lottie from 'lottie-react';
// Note: In a real app, we would import a JSON animation file. 
// For this demo, we'll simulate the loading state with CSS/Framer Motion if no JSON is available,
// or use a placeholder if the user provided one. Since I don't have a lottie file, I'll use a custom CSS animation.

const CreateStory = () => {
    const [step, setStep] = useState(1);
    const [isGenerating, setIsGenerating] = useState(false);
    const [formData, setFormData] = useState({
        childName: '',
        age: '',
        gender: '',
        interests: '',
        theme: 'fantasy',
        photo: null
    });
    const [previewUrl, setPreviewUrl] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({ ...prev, photo: file }));
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsGenerating(true);
        // Simulate generation delay
        setTimeout(() => {
            setIsGenerating(false);
            setStep(2); // Move to preview step
        }, 3000);
    };

    const themes = [
        { id: 'fantasy', name: 'Magical Fantasy', icon: '🦄' },
        { id: 'space', name: 'Space Adventure', icon: '🚀' },
        { id: 'jungle', name: 'Jungle Safari', icon: '🦁' },
        { id: 'underwater', name: 'Ocean Explorer', icon: '🐳' },
        { id: 'superhero', name: 'Superhero', icon: '⚡' },
    ];

    return (
        <div className="pt-24 pb-20 min-h-screen bg-slate-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Progress Steps */}
                <div className="mb-12 flex justify-center">
                    <div className="flex items-center space-x-4">
                        <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${step >= 1 ? 'bg-pastel-pink text-slate-800' : 'bg-slate-200 text-slate-500'}`}>1</div>
                        <div className={`w-16 h-1 bg-slate-200 rounded-full overflow-hidden`}>
                            <div className={`h-full bg-pastel-pink transition-all duration-500 ${step >= 2 ? 'w-full' : 'w-0'}`} />
                        </div>
                        <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${step >= 2 ? 'bg-pastel-pink text-slate-800' : 'bg-slate-200 text-slate-500'}`}>2</div>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {isGenerating ? (
                        <motion.div
                            key="generating"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center justify-center py-20 text-center"
                        >
                            <div className="relative w-32 h-32 mb-8">
                                <div className="absolute inset-0 border-4 border-pastel-pink rounded-full animate-spin border-t-transparent" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Sparkles className="w-12 h-12 text-pastel-purple animate-pulse" />
                                </div>
                            </div>
                            <h2 className="text-3xl font-bold text-slate-800 mb-4">Generating Magical Story...</h2>
                            <p className="text-slate-600">Weaving spells and painting pictures for {formData.childName}'s adventure!</p>
                        </motion.div>
                    ) : step === 1 ? (
                        <motion.div
                            key="form"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-slate-100"
                        >
                            <div className="text-center mb-10">
                                <h1 className="text-3xl font-bold text-slate-900 mb-2">Create Your Story</h1>
                                <p className="text-slate-500">Tell us a bit about the hero of this book.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 mb-2">Child's Name</label>
                                            <input
                                                type="text"
                                                name="childName"
                                                required
                                                value={formData.childName}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-pastel-pink focus:ring-2 focus:ring-pastel-pink/20 outline-none transition-all"
                                                placeholder="e.g. Oliver"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-slate-700 mb-2">Age</label>
                                                <input
                                                    type="number"
                                                    name="age"
                                                    required
                                                    value={formData.age}
                                                    onChange={handleInputChange}
                                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-pastel-pink focus:ring-2 focus:ring-pastel-pink/20 outline-none transition-all"
                                                    placeholder="e.g. 5"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-slate-700 mb-2">Gender</label>
                                                <select
                                                    name="gender"
                                                    required
                                                    value={formData.gender}
                                                    onChange={handleInputChange}
                                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-pastel-pink focus:ring-2 focus:ring-pastel-pink/20 outline-none transition-all bg-white"
                                                >
                                                    <option value="">Select</option>
                                                    <option value="boy">Boy</option>
                                                    <option value="girl">Girl</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 mb-2">Interests (comma separated)</label>
                                            <textarea
                                                name="interests"
                                                value={formData.interests}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-pastel-pink focus:ring-2 focus:ring-pastel-pink/20 outline-none transition-all"
                                                placeholder="e.g. Dinosaurs, Ice Cream, Space"
                                                rows="3"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 mb-2">Upload Photo</label>
                                            <div className="relative group">
                                                <div className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all ${previewUrl ? 'border-pastel-pink bg-pastel-pink/5' : 'border-slate-200 hover:border-pastel-pink hover:bg-slate-50'}`}>
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={handleFileChange}
                                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                                    />
                                                    {previewUrl ? (
                                                        <div className="relative">
                                                            <img src={previewUrl} alt="Preview" className="w-32 h-32 mx-auto rounded-full object-cover shadow-md mb-4" />
                                                            <p className="text-sm text-slate-600 font-medium">Click to change photo</p>
                                                        </div>
                                                    ) : (
                                                        <div className="space-y-4">
                                                            <div className="w-16 h-16 bg-pastel-blue/20 rounded-full flex items-center justify-center mx-auto text-pastel-blue group-hover:scale-110 transition-transform">
                                                                <Upload className="w-8 h-8" />
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-medium text-slate-700">Click to upload photo</p>
                                                                <p className="text-xs text-slate-500 mt-1">JPG, PNG up to 5MB</p>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 mb-2">Choose a Theme</label>
                                            <div className="grid grid-cols-2 gap-3">
                                                {themes.map((t) => (
                                                    <button
                                                        key={t.id}
                                                        type="button"
                                                        onClick={() => setFormData(prev => ({ ...prev, theme: t.id }))}
                                                        className={`p-3 rounded-xl border text-left transition-all flex items-center space-x-2 ${formData.theme === t.id ? 'border-pastel-pink bg-pastel-pink/20 ring-1 ring-pastel-pink' : 'border-slate-200 hover:border-pastel-pink/50'}`}
                                                    >
                                                        <span className="text-xl">{t.icon}</span>
                                                        <span className="text-sm font-medium text-slate-700">{t.name}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-slate-100">
                                    <button
                                        type="submit"
                                        className="w-full btn-primary flex items-center justify-center space-x-2 text-lg group"
                                    >
                                        <Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                                        <span>Generate Story</span>
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="preview"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100"
                        >
                            <div className="grid grid-cols-1 lg:grid-cols-2">
                                <div className="bg-slate-100 p-8 lg:p-12 flex items-center justify-center">
                                    <div className="aspect-[3/4] w-full max-w-md bg-white rounded shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500 relative overflow-hidden">
                                        {/* Book Cover Preview */}
                                        <div className="absolute inset-0 bg-pastel-pink/10 flex flex-col items-center justify-center p-8 text-center border-8 border-white">
                                            <div className="w-32 h-32 rounded-full bg-slate-200 mb-6 overflow-hidden border-4 border-white shadow-lg">
                                                {previewUrl ? (
                                                    <img src={previewUrl} alt="Child" className="w-full h-full object-cover" />
                                                ) : (
                                                    <ImageIcon className="w-full h-full p-8 text-slate-400" />
                                                )}
                                            </div>
                                            <h2 className="text-3xl font-serif font-bold text-slate-800 mb-2">The Adventures of {formData.childName}</h2>
                                            <p className="text-slate-500 font-serif italic">A {themes.find(t => t.id === formData.theme)?.name} Tale</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-8 lg:p-12">
                                    <div className="mb-8">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-4">
                                            <Check className="w-4 h-4 mr-1" /> Story Generated Successfully
                                        </span>
                                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Your Story is Ready!</h2>
                                        <p className="text-slate-600 leading-relaxed">
                                            We've created a magical {formData.theme} adventure starring {formData.childName}.
                                            The story includes personalized illustrations based on the photo you uploaded.
                                        </p>
                                    </div>

                                    <div className="space-y-4 mb-8">
                                        <div className="flex items-start space-x-3">
                                            <div className="w-6 h-6 rounded-full bg-pastel-pink flex items-center justify-center flex-shrink-0 mt-0.5">1</div>
                                            <p className="text-slate-600">24 Full-color illustrated pages</p>
                                        </div>
                                        <div className="flex items-start space-x-3">
                                            <div className="w-6 h-6 rounded-full bg-pastel-pink flex items-center justify-center flex-shrink-0 mt-0.5">2</div>
                                            <p className="text-slate-600">Hardcover or Softcover options</p>
                                        </div>
                                        <div className="flex items-start space-x-3">
                                            <div className="w-6 h-6 rounded-full bg-pastel-pink flex items-center justify-center flex-shrink-0 mt-0.5">3</div>
                                            <p className="text-slate-600">Free digital version included</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <button className="btn-primary flex-1">Order Print ($29.99)</button>
                                        <button className="btn-secondary flex-1">Read Preview</button>
                                    </div>

                                    <button
                                        onClick={() => setStep(1)}
                                        className="mt-6 text-slate-500 hover:text-slate-800 text-sm font-medium"
                                    >
                                        ← Create Another Story
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default CreateStory;
