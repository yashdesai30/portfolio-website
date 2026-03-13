import { motion } from "framer-motion";
import { metricsData } from "../data/conversationData";
import { useState } from "react";

const colorMap = {
    blue: { bg: "from-blue-500/10 to-blue-600/5", border: "border-blue-500/20", text: "text-blue-400", glow: "shadow-blue-500/10", shadow: "rgba(59, 130, 246, 0.2)" },
    green: { bg: "from-emerald-500/10 to-emerald-600/5", border: "border-emerald-500/20", text: "text-emerald-400", glow: "shadow-emerald-500/10", shadow: "rgba(16, 185, 129, 0.2)" },
    purple: { bg: "from-purple-500/10 to-purple-600/5", border: "border-purple-500/20", text: "text-purple-400", glow: "shadow-purple-500/10", shadow: "rgba(139, 92, 246, 0.2)" },
    orange: { bg: "from-orange-500/10 to-orange-600/5", border: "border-orange-500/20", text: "text-orange-400", glow: "shadow-orange-500/10", shadow: "rgba(249, 115, 22, 0.2)" },
    red: { bg: "from-red-500/10 to-red-600/5", border: "border-red-500/20", text: "text-red-400", glow: "shadow-red-500/10", shadow: "rgba(239, 68, 68, 0.2)" },
    cyan: { bg: "from-cyan-500/10 to-cyan-600/5", border: "border-cyan-500/20", text: "text-cyan-400", glow: "shadow-cyan-500/10", shadow: "rgba(6, 182, 212, 0.2)" },
};

function MetricCard({ metric, index, delay }) {
    const [isHovered, setIsHovered] = useState(false);
    const c = colorMap[metric.color] || colorMap.blue;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: delay + index * 0.08, type: "spring", stiffness: 150 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative"
            style={{ perspective: 1000 }}
        >
            <motion.div
                animate={isHovered ? {
                    rotateY: 10,
                    rotateX: -10,
                    scale: 1.05,
                    boxShadow: `0 20px 40px -10px ${c.shadow}`,
                    borderColor: `${c.text}40`
                } : {
                    rotateY: 0,
                    rotateX: 0,
                    scale: 1,
                    boxShadow: "0 0 0px transparent",
                    borderColor: "rgba(255, 255, 255, 0.06)"
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className={`relative rounded-2xl p-4 bg-gradient-to-b ${c.bg} border border-white/[0.06] text-center cursor-default h-full flex flex-col justify-center`}
                style={{ transformStyle: "preserve-3d" }}
            >
                <div
                    className={`text-3xl font-bold ${c.text} mb-1 tracking-tight`}
                    style={{ transform: "translateZ(30px)" }}
                >
                    {metric.value}
                </div>
                <div
                    className="text-[10px] text-gray-500 font-bold tracking-[0.1em] uppercase leading-tight"
                    style={{ transform: "translateZ(15px)" }}
                >
                    {metric.label}
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function MetricsSection({ delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay }}
            className="w-full grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4"
        >
            {metricsData.map((metric, i) => (
                <MetricCard key={i} metric={metric} index={i} delay={delay} />
            ))}
        </motion.div>
    );
}
