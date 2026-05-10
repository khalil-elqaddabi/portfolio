import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor() {
    const [isVisible, setIsVisible] = useState(false);
    const [hoverState, setHoverState] = useState('default'); // 'default', 'interactive'

    // Precision dot (instantaneous)
    const dotX = useSpring(-100, { stiffness: 1000, damping: 30, mass: 0.1 });
    const dotY = useSpring(-100, { stiffness: 1000, damping: 30, mass: 0.1 });

    // Sleek trailing aura 1 (fast follower)
    const trail1X = useSpring(-100, { stiffness: 400, damping: 28, mass: 0.2 });
    const trail1Y = useSpring(-100, { stiffness: 400, damping: 28, mass: 0.2 });

    // Sleek trailing aura 2 (smooth tail)
    const trail2X = useSpring(-100, { stiffness: 200, damping: 25, mass: 0.4 });
    const trail2Y = useSpring(-100, { stiffness: 200, damping: 25, mass: 0.4 });

    useEffect(() => {
        const onMouseMove = (e) => {
            if (!isVisible) setIsVisible(true);

            const { clientX: x, clientY: y } = e;

            // Update spring centers
            dotX.set(x - 4);     // dot width 8px
            dotY.set(y - 4);
            trail1X.set(x - 12); // trail1 width 24px
            trail1Y.set(y - 12);
            trail2X.set(x - 20); // trail2 width 40px
            trail2Y.set(y - 20);
        };

        const onMouseOver = (e) => {
            const isInteractive = e.target.closest('a, button, input, textarea');
            // For images or cards, we could set a 'magnetic' state, but 'interactive' works globally
            setHoverState(isInteractive ? 'interactive' : 'default');
        };

        const onMouseLeave = () => setIsVisible(false);

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseover', onMouseOver);
        document.addEventListener('mouseleave', onMouseLeave);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseover', onMouseOver);
            document.removeEventListener('mouseleave', onMouseLeave);
        };
    }, [isVisible, dotX, dotY, trail1X, trail1Y, trail2X, trail2Y]);

    if (!isVisible) return null;

    return (
        <>
            {/* Deep smooth trailing aura */}
            <motion.div
                className="fixed top-0 left-0 w-10 h-10 bg-primary/20 rounded-full pointer-events-none z-[9997] hidden md:flex items-center justify-center blur-md mix-blend-screen"
                style={{ x: trail2X, y: trail2Y }}
                animate={{
                    scale: hoverState === 'interactive' ? 1.5 : 1,
                    opacity: hoverState === 'interactive' ? 0.3 : 0.6,
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
            />

            {/* Primary fast following aura */}
            <motion.div
                className="fixed top-0 left-0 w-6 h-6 bg-secondary/40 rounded-full pointer-events-none z-[9998] hidden md:block blur-[2px] shadow-[0_0_15px_rgba(192,132,252,0.4)]"
                style={{ x: trail1X, y: trail1Y }}
                animate={{
                    scale: hoverState === 'interactive' ? 2.5 : 1,
                    borderRadius: hoverState === 'interactive' ? "12px" : "50%",
                    backgroundColor: hoverState === 'interactive' ? "rgba(255, 255, 255, 0.1)" : "rgba(192, 132, 252, 0.4)",
                }}
                transition={{ duration: 0.3 }}
            />

            {/* Precision Core Dot (Slight glow, highly responsive) */}
            <motion.div
                className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] hidden md:block shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                style={{ x: dotX, y: dotY }}
                animate={{
                    scale: hoverState === 'interactive' ? 0 : 1,
                    opacity: hoverState === 'interactive' ? 0 : 1,
                }}
                transition={{ duration: 0.2 }}
            />
        </>
    );
}
