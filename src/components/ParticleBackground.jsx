"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

export default function ParticleBackground({ scrollProgress = 0 }) {
    const [mounted, setMounted] = useState(false);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const requestRef = useRef();

    useEffect(() => {
        setMounted(true);
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    if (!mounted) return null;

    const p = scrollProgress / 100;
    const hue1 = Math.round(220 + p * 160);
    const hue2 = Math.round(260 - p * 80);
    const intensity = 0.05 + p * 0.06;
    const orbScale = 1 + p * 0.2;

    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#030306]">
            {/* Ambient Base Light */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.03),transparent_70%)]" />

            {/* Mouse Following Light (Interactive) */}
            <div
                className="absolute w-[600px] h-[600px] rounded-full blur-[140px] opacity-20 pointer-events-none"
                style={{
                    left: mousePos.x - 300,
                    top: mousePos.y - 300,
                    background: `radial-gradient(circle, hsl(${hue1}, 50%, 50%), transparent 70%)`,
                    transition: 'left 0.15s ease-out, top 0.15s ease-out',
                }}
            />

            {/* Primary Volumetric Light — reacts to scroll */}
            <motion.div
                className="absolute w-[700px] h-[700px] rounded-full blur-[180px]"
                style={{
                    top: `${10 - p * 30}%`,
                    left: `${5 + p * 20}%`,
                    background: `hsl(${hue1}, 70%, 50%)`,
                    opacity: intensity * 7,
                    scale: orbScale,
                }}
                animate={{ scale: [orbScale, orbScale * 1.05, orbScale] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Secondary Light */}
            <motion.div
                className="absolute w-[600px] h-[600px] rounded-full blur-[160px]"
                style={{
                    bottom: `${5 + p * 20}%`,
                    right: `${10 - p * 15}%`,
                    background: `hsl(${hue2}, 60%, 45%)`,
                    opacity: intensity * 6,
                    scale: orbScale * 0.9,
                }}
                animate={{ scale: [orbScale * 0.9, orbScale * 1, orbScale * 0.9] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />

            {/* Digital Grid Layer (Faint but premium) */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
                    backgroundSize: '100px 100px',
                    perspective: '1000px',
                    transform: `rotateX(60deg) translateY(${p * 200}px)`,
                }}
            />

            {/* Noise texture for grain/film effect */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWx0ZXI9InVybCgjYSkiIG9wYWNpdHk9Ii4wMyIvPjwvc3ZnPg==')] opacity-[0.05]" />
        </div>
    );
}
