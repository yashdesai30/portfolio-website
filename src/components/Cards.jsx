import { motion } from "framer-motion";
import { achievementsData, educationData } from "../data/conversationData";
import { GraduationCap, MapPin, Calendar, Award } from "lucide-react";

export function AchievementsSection({ delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay }}
            className="w-full space-y-3 mb-4"
        >
            {achievementsData.map((ach, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: delay + i * 0.1, type: "spring", stiffness: 120 }}
                    whileHover={{ y: -2 }}
                    className="glass-card rounded-2xl p-5 group"
                >
                    <div className="flex items-start space-x-3">
                        <div className="p-2 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/10 text-amber-400 group-hover:shadow-[0_0_12px_rgba(245,158,11,0.2)] transition-shadow">
                            <Award size={16} />
                        </div>
                        <div>
                            <h3 className="text-[16px] font-semibold text-white leading-tight">{ach.title}</h3>
                            <p className="text-[12px] text-gray-500 font-mono tracking-wider mt-1 uppercase">{ach.organization}</p>
                            <p className="text-[13px] text-gray-400 leading-relaxed mt-2">{ach.description}</p>
                        </div>
                    </div>
                </motion.div>
            ))}
        </motion.div>
    );
}

export function EducationSection({ delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay, type: "spring" }}
            className="w-full mb-4"
        >
            {educationData.map((edu, i) => (
                <div key={i} className="glass-card rounded-2xl p-5">
                    <div className="flex items-start space-x-3 mb-3">
                        <div className="p-2 rounded-xl bg-gradient-to-br from-purple-500/20 to-indigo-500/10 border border-purple-500/10 text-purple-400">
                            <GraduationCap size={18} />
                        </div>
                        <div>
                            <h3 className="text-[16px] font-semibold text-white leading-tight">{edu.degree}</h3>
                            <p className="text-[14px] text-gray-400 mt-1">{edu.university}</p>
                        </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 mt-3">
                        <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-white/[0.04] border border-white/[0.06] text-gray-400 rounded-lg text-[11px] font-mono tracking-wide">
                            <MapPin size={11} className="text-gray-500" />
                            <span>{edu.location}</span>
                        </span>
                        <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-white/[0.04] border border-white/[0.06] text-gray-400 rounded-lg text-[11px] font-mono tracking-wide">
                            <Calendar size={11} className="text-gray-500" />
                            <span>{edu.period}</span>
                        </span>
                        <span className="px-3 py-1.5 bg-purple-500/10 border border-purple-500/15 text-purple-300 rounded-lg text-[11px] font-mono font-medium tracking-wide">
                            CGPA: {edu.gpa}
                        </span>
                    </div>
                </div>
            ))}
        </motion.div>
    );
}
