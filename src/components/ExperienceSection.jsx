import { motion } from "framer-motion";
import { experienceData } from "../data/conversationData";
import { Briefcase, ChevronRight } from "lucide-react";

export default function ExperienceSection({ delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay }}
            className="w-full mb-4 space-y-4"
        >
            {experienceData.map((exp, i) => (
                <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: delay + i * 0.12, type: "spring", stiffness: 120 }}
                    whileHover={{ y: -2 }}
                    className="glass-card rounded-2xl p-5 group"
                >
                    {/* Role Header */}
                    <div className="flex items-start space-x-3 mb-3">
                        <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/10 border border-blue-500/10 text-blue-400 group-hover:shadow-[0_0_12px_rgba(59,130,246,0.2)] transition-shadow">
                            <Briefcase size={16} />
                        </div>
                        <div>
                            <h3 className="text-[16px] font-semibold text-white leading-tight">{exp.role}</h3>
                            <div className="text-[12px] text-gray-500 font-mono tracking-wider mt-1 uppercase">
                                {exp.company} · {exp.period}
                            </div>
                        </div>
                    </div>

                    {/* Bullet Points */}
                    <div className="space-y-2 ml-1">
                        {exp.bullets.map((bullet, j) => (
                            <motion.div
                                key={j}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: delay + i * 0.12 + j * 0.04 }}
                                className="flex items-start space-x-2 text-[13px] text-gray-400 leading-relaxed"
                            >
                                <ChevronRight size={13} className="text-blue-500/50 mt-0.5 flex-shrink-0" />
                                <span>{bullet}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            ))}
        </motion.div>
    );
}
