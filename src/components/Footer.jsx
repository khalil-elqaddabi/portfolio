import React from 'react';
import { Code2 } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-white/5 glass relative mt-20">
            <div className="container mx-auto px-4 md:px-8 py-12">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">

                    <div className="flex flex-col items-center md:items-start gap-2">
                        <a href="#" className="flex items-center gap-2 group">
                            <Code2 className="w-6 h-6 text-primary group-hover:text-secondary transition-colors" />
                            <span className="text-lg font-bold tracking-wider text-glow">KHALIL</span>
                        </a>
                        <p className="text-sm text-foreground/70">
                            Building the future of the web, one component at a time.
                        </p>
                    </div>

                    <div className="flex items-center gap-6">
                        <a href="https://github.com/khalil-elqaddabi" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors">
                            <FaGithub className="w-5 h-5" />
                        </a>
                        <a href="https://www.linkedin.com/in/khalil-el-qaddabi-34b8a93aa/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-500/20 hover:text-blue-500 transition-colors">
                            <FaLinkedin className="w-5 h-5" />
                        </a>
                        <a href="https://www.instagram.com/khalilelqa?igsh=MTU0NzJ2em10dzJ0bQ==" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-pink-500/20 hover:text-pink-500 transition-colors">
                            <FaInstagram className="w-5 h-5" />
                        </a>
                    </div>

                </div>

                <div className="border-t border-white/5 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground/60">
                    <p>© {currentYear} Khalil El Qaddabi. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-foreground/80 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-foreground/80 transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
