'use client';

import React from 'react';
import { RadialScrollGallery } from '@/components/OrbitGallery';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight, Zap, Star, Sparkles, Mail } from 'lucide-react';

const works = [
    { id: 1, title: "Afro-Cyberpunk", cat: "Art Direction", img: "https://images.unsplash.com/photo-1535295972055-1c762f4483e5?q=80&w=800" },
    { id: 2, title: "Neon Nairobi", cat: "Motion", img: "https://images.unsplash.com/photo-1565520651265-2a34b41b9970?q=80&w=800" },
    { id: 3, title: "Liquid Gold", cat: "3D Render", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800" },
    { id: 4, title: "Vogue Italia", cat: "Commercial", img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=800" },
    { id: 5, title: "Chrome Hearts", cat: "Visualizer", img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800" },
    { id: 6, title: "Savage Fenty", cat: "Campaign", img: "https://images.unsplash.com/photo-1583338917451-face2751d8d5?q=80&w=800" },
    { id: 7, title: "Metaverse Zero", cat: "VR Asset", img: "https://images.unsplash.com/photo-1614728853913-1e23866f1c97?q=80&w=800" },
    { id: 8, title: "Glitch Series", cat: "Personal", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800" },
    { id: 9, title: "Kinetic Typo", cat: "Experiment", img: "https://images.unsplash.com/photo-1605218427368-35b85a3c0597?q=80&w=800" },
    { id: 10, title: "Void Walker", cat: "Character", img: "https://images.unsplash.com/photo-1515630278258-407f66498911?q=80&w=800" },
];

export default function WorkPage() {
    return (
        <div className="min-h-screen bg-black">
            {/* Header */}
            <section className="pt-24 pb-12 px-6 text-center">
                <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
                    SELECTED WORKS
                </h1>
                <p className="text-gray-400 max-w-xl mx-auto text-lg">
                    A curation of motion, code, and chaos. Explore the gallery below.
                </p>
            </section>

            {/* Orbit Gallery */}
            <RadialScrollGallery
                baseRadius={500}
                mobileRadius={200}
                visiblePercentage={55}
                scrollDuration={4000} // Slower for more items
                className="my-12"
            >
                {(hoveredIndex) =>
                    works.map((work, index) => {
                        const isHovered = hoveredIndex === index;
                        return (
                            <Card
                                key={work.id}
                                className={`w-[200px] h-[260px] md:w-[300px] md:h-[380px] overflow-hidden border-0 bg-neutral-900/90 backdrop-blur-md transition-all duration-300 group
                        ${isHovered ? 'ring-2 ring-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.5)] z-50 scale-110' : 'opacity-80 grayscale hover:grayscale-0 hover:opacity-100'}
                    `}
                            >
                                <CardContent className="p-0 h-full relative flex flex-col">
                                    <div className="relative flex-1 overflow-hidden">
                                        <img
                                            src={work.img}
                                            alt={work.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-60" />
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                        <div className="flex justify-between items-end">
                                            <div>
                                                <Badge className="bg-white/10 hover:bg-white/20 text-white mb-2 border-0 backdrop-blur-md text-xs">
                                                    {work.cat}
                                                </Badge>
                                                <h3 className="text-lg font-bold text-white tracking-tight leading-none">
                                                    {work.title}
                                                </h3>
                                            </div>
                                            <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300 delay-100">
                                                <ArrowUpRight className="w-5 h-5" />
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })
                }
            </RadialScrollGallery>

            {/* Project Rationale */}
            <section className="py-24 bg-neutral-950 border-y border-white/5">
                <div className="container mx-auto px-6 max-w-3xl text-center">
                    <Badge variant="outline" className="mb-6">PROCESS</Badge>
                    <h2 className="text-3xl md:text-5xl font-bold mb-8">From Concept to Glitch</h2>
                    <div className="text-gray-400 space-y-6 text-lg leading-relaxed">
                        <p>
                            Every project begins with a deep dive into the sonic or visual identity of the brand. I don't just make things move; I give them a pulse.
                        </p>
                        <p>
                            My workflow integrates procedural generation in Houdini/Blender with the precise control of After Effects. The result is a unique "controlled chaos" signature that defines my style.
                        </p>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="container mx-auto px-6 py-24">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Commission Rates</h2>
                    <p className="text-gray-400">Clear pricing for clear tiers.</p>
                </div>

                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Tier 1 */}
                    <div className="p-8 rounded-3xl bg-neutral-900 border border-white/5 hover:border-blue-500/50 transition-colors group flex flex-col">
                        <div className="mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Zap className="w-7 h-7 text-blue-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Quick Render</h3>
                            <div className="mt-4 flex items-baseline">
                                <span className="text-4xl font-bold text-white">$500</span>
                                <span className="ml-2 text-gray-500">/ project</span>
                            </div>
                        </div>
                        <ul className="text-gray-400 space-y-4 mb-8 flex-1">
                            <li className="flex gap-3"><span className="text-blue-500">•</span> 5s Seamless Loop</li>
                            <li className="flex gap-3"><span className="text-blue-500">•</span> 1 Revision Round</li>
                            <li className="flex gap-3"><span className="text-blue-500">•</span> 1080p Export</li>
                            <li className="flex gap-3"><span className="text-blue-500">•</span> Standard Licensing</li>
                        </ul>
                        <button className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all hover:shadow-lg hover:shadow-blue-500/25">
                            Select Basic
                        </button>
                    </div>

                    {/* Tier 2 */}
                    <div className="p-8 rounded-3xl bg-neutral-900 border border-purple-500 hover:border-purple-400 transition-colors group relative overflow-hidden flex flex-col scale-105 shadow-2xl shadow-purple-900/20 z-10">
                        <div className="absolute top-0 right-0 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-bl-xl">POPULAR</div>
                        <div className="mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Star className="w-7 h-7 text-purple-400 fill-purple-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Full Loop</h3>
                            <div className="mt-4 flex items-baseline">
                                <span className="text-4xl font-bold text-white">$1,200</span>
                                <span className="ml-2 text-gray-500">/ project</span>
                            </div>
                        </div>
                        <ul className="text-gray-300 space-y-4 mb-8 flex-1">
                            <li className="flex gap-3"><span className="text-purple-500">•</span> 15s Seamless Loop</li>
                            <li className="flex gap-3"><span className="text-purple-500">•</span> 3 Revision Rounds</li>
                            <li className="flex gap-3"><span className="text-purple-500">•</span> 4K Export</li>
                            <li className="flex gap-3"><span className="text-purple-500">•</span> Project Files Included</li>
                            <li className="flex gap-3"><span className="text-purple-500">•</span> Social Media Cuts</li>
                        </ul>
                        <button className="w-full py-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold transition-all hover:shadow-lg hover:shadow-purple-500/40">
                            Get Started
                        </button>
                    </div>

                    {/* Tier 3 */}
                    <div className="p-8 rounded-3xl bg-neutral-900 border border-white/5 hover:border-pink-500/50 transition-colors group flex flex-col">
                        <div className="mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-pink-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Sparkles className="w-7 h-7 text-pink-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Campaign</h3>
                            <div className="mt-4 flex items-baseline">
                                <span className="text-4xl font-bold text-white">$3,500+</span>
                                <span className="ml-2 text-gray-500">/ project</span>
                            </div>
                        </div>
                        <ul className="text-gray-400 space-y-4 mb-8 flex-1">
                            <li className="flex gap-3"><span className="text-pink-500">•</span> 30s+ Narrative</li>
                            <li className="flex gap-3"><span className="text-pink-500">•</span> Unlimited Revisions</li>
                            <li className="flex gap-3"><span className="text-pink-500">•</span> Multi-format Export</li>
                            <li className="flex gap-3"><span className="text-pink-500">•</span> Custom Sound Design</li>
                        </ul>
                        <button className="w-full py-4 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold transition-all hover:shadow-lg">
                            Contact Agent
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
