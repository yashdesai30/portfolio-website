import { motion } from "framer-motion";
import { summaryPoints } from "../data/conversationData";

export default function SummarySection({ delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay }}
            className="w-full mb-4 space-y-4"
        >
            {summaryPoints.map((point, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -30, filter: "blur(10px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{
                        delay: delay + i * 0.15,
                        type: "spring",
                        stiffness: 100,
                        damping: 20
                    }}
                    whileHover={{ x: 5, scale: 1.01 }}
                    className="flex items-start space-x-4 py-3 px-4 glass-card rounded-2xl group transition-all duration-300"
                >
                    <div className="text-2xl flex-shrink-0 bg-white/[0.04] w-12 h-12 rounded-xl flex items-center justify-center border border-white/[0.06] group-hover:bg-white/[0.08] transition-colors shadow-inner">
                        {point.emoji}
                    </div>
                    <div className="flex-1 pt-1">
                        <span className="text-[14px] text-gray-300 leading-relaxed font-medium group-hover:text-white transition-colors">
                            {point.text}
                        </span>
                    </div>
                </motion.div>
            ))}
        </motion.div>
    );
}
