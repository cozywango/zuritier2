'use client';

import React from 'react';
import Link from 'next/link';
import { ShaderIdentity } from '@/components/ShaderIdentity';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ArrowRight,
  Users,
  Zap,
  Layers,
  Box,
  Move3d,
  Cpu,
  Palette
} from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section - Fullscreen */}
      <section className="relative w-full h-screen">
        <div className="absolute inset-0">
          <ShaderIdentity profileImage="https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=800&q=80" />
        </div>

        {/* Overlay Text Removed - integrated into ShaderIdentity */}

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
          <div className="w-1 h-16 bg-gradient-to-b from-transparent via-white to-transparent rounded-full" />
        </div>
      </section>

      {/* About Section - "The Alchemist" */}
      <section className="py-24 bg-neutral-950 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-900/10 to-transparent pointer-events-none" />

        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
          {/* Left Column: Title */}
          <div>
            <Badge variant="outline" className="mb-6 text-purple-400 border-purple-400/30 px-4 py-1">ABOUT ME</Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Digital Alchemist<br />
              Based in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">Nairobi.</span>
            </h2>
          </div>

          {/* Right Column: Bio & Metrics */}
          <div className="space-y-8">
            <div className="text-lg text-gray-400 space-y-4 leading-relaxed">
              <p>
                I am a VR/AR Designer and Motion Developer based in Nairobi, creating modern, user-friendly realities that bring ideas to life.
              </p>
              <p>
                I create visuals for A-list music artists and brands, blurring the line between the physical and the digital. My work isn't just seen; it's felt.
              </p>
              <p>
                From Nairobi to the Metaverse, I build worlds that defy physics and embrace the glitch.
              </p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-6 border-t border-white/10">
              <div className="flex flex-col">
                <div className="flex items-center gap-2 text-white font-bold text-2xl">
                  <Users className="w-5 h-5 text-blue-500" />
                  450k+
                </div>
                <span className="text-sm text-gray-500 uppercase tracking-wider">Followers</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2 text-white font-bold text-2xl">
                  <Zap className="w-5 h-5 text-purple-500" />
                  1.2M
                </div>
                <span className="text-sm text-gray-500 uppercase tracking-wider">Avg Reach</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2 text-white font-bold text-2xl">
                  <Layers className="w-5 h-5 text-pink-500" />
                  50+
                </div>
                <span className="text-sm text-gray-500 uppercase tracking-wider">Projects</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Expertise Section */}
      <section className="py-24 bg-black border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-2">Technical Arsenal</h3>
            <p className="text-gray-400">The tools I use to bend reality.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { name: "Blender 3D", icon: Box },
              { name: "Cinema 4D", icon: Move3d },
              { name: "After Effects", icon: Layers },
              { name: "Three.js", icon: Cpu },
              { name: "React / Next.js", icon: Palette }, // Using generic palette for code/creative
            ].map((tool) => (
              <div key={tool.name} className="p-6 bg-neutral-900/50 border border-white/5 hover:border-blue-500/50 rounded-xl transition-all group hover:-translate-y-1">
                <tool.icon className="w-8 h-8 text-gray-500 group-hover:text-blue-400 mb-4 transition-colors" />
                <h4 className="font-medium text-gray-200">{tool.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-b from-neutral-950 to-black text-center px-4">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">
            Ready to see the <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">magic?</span>
          </h2>
          <p className="text-xl text-gray-400">
            Explore a curation of my finest motion work, glitches, and 3D renders.
          </p>
          <div className="pt-4">
            <Link href="/work">
              <Button size="lg" className="bg-white text-black hover:bg-gray-200 px-8 py-6 text-lg rounded-full">
                View Selected Works <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
