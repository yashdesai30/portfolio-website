"use client";

import { motion, AnimatePresence } from "framer-motion";
import { skillsData } from "../data/conversationData";
import { useState, useMemo, useCallback } from "react";

const categoryConfig = {
    Languages: { color: "#3b82f6", bg: "bg-blue-500/10", border: "border-blue-500/20", text: "text-blue-300", barColor: "bg-blue-500" },
    Frameworks: { color: "#10b981", bg: "bg-emerald-500/10", border: "border-emerald-500/20", text: "text-emerald-300", barColor: "bg-emerald-500" },
    Cloud: { color: "#8b5cf6", bg: "bg-purple-500/10", border: "border-purple-500/20", text: "text-purple-300", barColor: "bg-purple-500" },
    Database: { color: "#f97316", bg: "bg-orange-500/10", border: "border-orange-500/20", text: "text-orange-300", barColor: "bg-orange-500" },
    Tools: { color: "#6b7280", bg: "bg-gray-500/10", border: "border-gray-500/20", text: "text-gray-300", barColor: "bg-gray-400" },
};

// Generate particle positions once, not on every render
function generateParticles(count) {
    return Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 2 + Math.random() * 3,
        duration: 0.6 + Math.random() * 0.8,
        delay: Math.random() * 0.3,
        angle: (Math.PI * 2 * i) / count,
    }));
}

const PARTICLES = generateParticles(8);

function SkillCard({ skill, index, delay }) {
    const [isHovered, setIsHovered] = useState(false);
    const [isClicked, setIsClicked] = useState(false);
    const config = categoryConfig[skill.category] || categoryConfig.Tools;

    const handleClick = useCallback(() => {
        setIsClicked(prev => !prev);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20, rotateX: 25 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: delay + index * 0.04, type: "spring", stiffness: 150, damping: 18 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleClick}
            className="relative cursor-pointer select-none"
            style={{ perspective: 600 }}
        >
            <motion.div
                animate={isHovered
                    ? { rotateY: 5, rotateX: -5, scale: 1.08 }
                    : { rotateY: 0, rotateX: 0, scale: 1 }
                }
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className={`relative rounded-xl border ${config.border} ${config.bg} overflow-visible`}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Animated glowing outline */}
                <motion.div
                    className="absolute -inset-[1px] rounded-xl pointer-events-none"
                    animate={isHovered ? {
                        boxShadow: `0 0 20px ${config.color}40, 0 0 40px ${config.color}20, inset 0 0 20px ${config.color}10`,
                        borderColor: `${config.color}60`,
                    } : {
                        boxShadow: "0 0 0px transparent",
                        borderColor: "transparent",
                    }}
                    style={{ border: "1px solid transparent", borderRadius: 12 }}
                    transition={{ duration: 0.25 }}
                />

                {/* Particle burst on hover */}
                <AnimatePresence>
                    {isHovered && PARTICLES.map((p) => (
                        <motion.div
                            key={p.id}
                            className="absolute rounded-full pointer-events-none"
                            style={{
                                width: p.size,
                                height: p.size,
                                background: config.color,
                                left: '50%',
                                top: '50%',
                                filter: `blur(${p.size > 3 ? 1 : 0}px)`,
                            }}
                            initial={{ x: 0, y: 0, opacity: 0.8, scale: 1 }}
                            animate={{
                                x: Math.cos(p.angle) * (25 + p.size * 5),
                                y: Math.sin(p.angle) * (20 + p.size * 4),
                                opacity: 0,
                                scale: 0.3,
                            }}
                            exit={{ opacity: 0 }}
                            transition={{
                                duration: p.duration,
                                delay: p.delay,
                                ease: "easeOut",
                            }}
                        />
                    ))}
                </AnimatePresence>

                {/* Main label */}
                <div className={`px-4 py-2.5 ${config.text} text-[13px] font-medium tracking-wide flex items-center space-x-2 relative z-10`}>
                    <span>{skill.name}</span>
                </div>

                {/* Proficiency bar */}
                <div className="px-4 pb-2.5 relative z-10">
                    <div className="w-full h-1 bg-white/[0.06] rounded-full overflow-hidden">
                        <motion.div
                            className={`h-full ${config.barColor} rounded-full`}
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.proficiency}%` }}
                            transition={{ delay: delay + index * 0.04 + 0.3, duration: 0.8, ease: "easeOut" }}
                        />
                    </div>
                </div>
            </motion.div>

            {/* Tooltip — description on hover OR click */}
            <AnimatePresence>
                {(isHovered || isClicked) && (
                    <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 5, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 right-0 top-full mt-2 z-50 px-3 py-2 bg-[#12121f] border border-white/10 rounded-lg shadow-2xl backdrop-blur-sm"
                        style={{ minWidth: 200 }}
                    >
                        <p className="text-[12px] text-gray-300 leading-relaxed">{skill.desc}</p>
                        <div className="flex items-center justify-between mt-1.5">
                            <span className="text-[11px] text-gray-500 font-mono">{skill.category}</span>
                            <span className={`text-[11px] font-mono font-bold ${config.text}`}>{skill.proficiency}%</span>
                        </div>

                        {/* Mini proficiency visualization */}
                        <div className="mt-2 w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                            <motion.div
                                className={`h-full ${config.barColor} rounded-full`}
                                initial={{ width: 0 }}
                                animate={{ width: `${skill.proficiency}%` }}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default function SkillsSection({ delay = 0 }) {
    // Memoize categories to avoid recalculation on re-renders
    const grouped = useMemo(() => {
        const categories = [...new Set(skillsData.map(s => s.category))];
        return categories.map(cat => ({
            name: cat,
            skills: skillsData.filter(s => s.category === cat),
            config: categoryConfig[cat] || categoryConfig.Tools,
        }));
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay }}
            className="w-full mb-4 space-y-5"
        >
            {grouped.map(({ name, skills, config }, ci) => (
                <motion.div
                    key={name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: delay + ci * 0.1 }}
                >
                    <div className="flex items-center space-x-2 mb-3">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: config.color }} />
                        <span className="text-[11px] text-gray-500 font-mono uppercase tracking-widest">{name}</span>
                    </div>
                    <div className="flex flex-wrap gap-2" style={{ perspective: 800 }}>
                        {skills.map((skill, si) => (
                            <SkillCard key={si} skill={skill} index={si} delay={delay + ci * 0.1} />
                        ))}
                    </div>
                </motion.div>
            ))}
        </motion.div>
    );
}
