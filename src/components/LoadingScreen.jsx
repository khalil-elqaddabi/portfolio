import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2 } from 'lucide-react';

export default function LoadingScreen({ onComplete }) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress(old => {
                if (old >= 100) {
                    clearInterval(timer);
                    setTimeout(onComplete, 500); // Give time for full bar before unmounting
                    return 100;
                }
                return old + Math.floor(Math.random() * 15) + 5;
            });
        }, 150);
        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="fixed inset-0 z-[100] bg-bg-dark flex flex-col items-center justify-center p-4"
            >
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col items-center gap-8"
                >
                    <div className="relative flex items-center justify-center">
                        {/* Glow Aura */}
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.4, 0.8, 0.4],
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 2,
                            }}
                            className="absolute w-40 h-40 rounded-full bg-gradient-to-r from-primary via-secondary to-primary blur-3xl"
                        />

                        {/* Orb */}
                        <motion.div
                            animate={{
                                scale: [1, 1.05, 1],
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 1.8,
                            }}
                            className="
      relative w-32 h-32 rounded-full
      bg-gradient-to-br from-primary via-secondary to-black
      shadow-[0_0_80px_rgba(139,92,246,0.5)]
      flex items-center justify-center
    "
                        >
                            <Code2 className="w-14 h-14 text-white" />
                        </motion.div>
                    </div>

                    <div className="w-64 flex flex-col gap-2">
                        <div className="flex justify-between text-sm font-medium font-mono text-primary">
                            <span>INITIALIZING PORTFOLIO</span>
                            <span>{Math.min(progress, 100)}%</span>
                        </div>

                        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden border border-white/5">
                            <motion.div
                                className="h-full bg-gradient-to-r from-primary to-secondary relative"
                                initial={{ width: 0 }}
                                animate={{ width: `${Math.min(progress, 100)}%` }}
                                transition={{ duration: 0.2 }}
                            >
                                <div className="absolute inset-0 bg-white/20 animate-pulse" />
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
