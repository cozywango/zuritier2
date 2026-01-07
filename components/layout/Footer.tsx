import { Instagram, Linkedin, Twitter, Dribbble } from 'lucide-react';

export function Footer() {
    return (
        <footer id="contact" className="w-full bg-neutral-950 border-t border-white/10 py-12 md:py-20">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">

                {/* Brand */}
                <div className="text-center md:text-left">
                    <h3 className="text-2xl font-bold text-white tracking-tight mb-2">ZURI ABARA</h3>
                    <p className="text-gray-400 text-sm">© {new Date().getFullYear()} All Rights Reserved.</p>
                </div>

                {/* Socials */}
                <div className="flex items-center gap-6">
                    <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors transform hover:scale-110">
                        <Instagram className="w-6 h-6" />
                        <span className="sr-only">Instagram</span>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors transform hover:scale-110">
                        <Twitter className="w-6 h-6" />
                        <span className="sr-only">Twitter</span>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-pink-600 transition-colors transform hover:scale-110">
                        <Dribbble className="w-6 h-6" /> {/* Simulating Behance with Dribbble as Lucide might not have Behance or it's similar */}
                        <span className="sr-only">Behance</span>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors transform hover:scale-110">
                        <Linkedin className="w-6 h-6" />
                        <span className="sr-only">LinkedIn</span>
                    </a>
                </div>
            </div>
        </footer>
    );
}
