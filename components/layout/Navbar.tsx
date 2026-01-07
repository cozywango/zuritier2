'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

export function Navbar() {
    const pathname = usePathname();

    const navItems = [
        { name: 'Home', href: '/' },
        { name: 'Work', href: '/work' },
        // Contact will just scroll to footer or be a separate page, for now let's make it a link to footer section if possible, or just a placeholder link
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold tracking-tighter text-white hover:text-purple-400 transition-colors">
                    ZURI.
                </Link>

                {/* Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-white",
                                pathname === item.href ? "text-white" : "text-gray-400"
                            )}
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                {/* Action */}
                <div className="flex items-center gap-4">
                    <Button variant="outline" className="hidden md:flex gap-2 border-white/20 hover:bg-white/10 hover:text-white text-gray-300">
                        <Download className="w-4 h-4" />
                        Download CV
                    </Button>
                    {/* Mobile Menu Trigger could go here */}
                </div>
            </div>
        </header>
    );
}
