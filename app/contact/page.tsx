'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate form submission
        alert("Thanks for reaching out! I'll glitch into your inbox soon.");
    };

    return (
        <div className="min-h-screen bg-black pt-24 pb-12 px-6">
            <div className="container mx-auto max-w-4xl">

                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-6">
                        Let's Create Magic
                    </h1>
                    <p className="text-xl text-gray-400">
                        Have a project in mind? Let's break the simulation together.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-start">

                    {/* Contact Info */}
                    <div className="space-y-8">
                        <Card className="bg-neutral-900 border-white/10">
                            <CardHeader>
                                <CardTitle className="text-white">Contact Details</CardTitle>
                                <CardDescription>Direct lines to the source.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                                        <Mail className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <span>zuri@glitch.africa</span>
                                </div>
                                <div className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                                    <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center">
                                        <Phone className="w-5 h-5 text-purple-400" />
                                    </div>
                                    <span>+254 700 000 000</span>
                                </div>
                                <div className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                                    <div className="w-10 h-10 rounded-full bg-pink-500/10 flex items-center justify-center">
                                        <MapPin className="w-5 h-5 text-pink-400" />
                                    </div>
                                    <span>Nairobi, Kenya</span>
                                </div>
                            </CardContent>
                        </Card>

                        <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-white/5">
                            <p className="text-gray-400 italic">
                                "The only limit is your imagination. And maybe rendering time."
                            </p>
                        </div>
                    </div>

                    {/* Form */}
                    <Card className="bg-neutral-900 border-white/10">
                        <CardHeader>
                            <CardTitle className="text-white">Start a Project</CardTitle>
                            <CardDescription>Tell me about your vision.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid gap-2">
                                    <Label htmlFor="name" className="text-gray-300">Name</Label>
                                    <Input id="name" placeholder="Your Name" className="bg-black/50 border-white/10 text-white placeholder:text-gray-600 focus:border-purple-500" required />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="email" className="text-gray-300">Email</Label>
                                    <Input id="email" type="email" placeholder="project@example.com" className="bg-black/50 border-white/10 text-white placeholder:text-gray-600 focus:border-purple-500" required />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="service" className="text-gray-300">Service Interest</Label>
                                    <select id="service" className="flex h-10 w-full rounded-md border border-input bg-black/50 border-white/10 px-3 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus:border-purple-500">
                                        <option>Quick Render ($500)</option>
                                        <option>Full Loop ($1,200)</option>
                                        <option>Campaign ($3,500+)</option>
                                        <option>Custom Project</option>
                                    </select>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="message" className="text-gray-300">Message</Label>
                                    <Textarea id="message" placeholder="Describe your glitch..." className="bg-black/50 border-white/10 text-white placeholder:text-gray-600 focus:border-purple-500 min-h-[120px]" required />
                                </div>
                                <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-6">
                                    Send Transmission <Send className="ml-2 w-4 h-4" />
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                </div>
            </div>
        </div>
    );
}
