import { motion } from "framer-motion";

export default function TypingIndicator() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex w-full py-4 justify-start"
        >
            <div className="flex w-full space-x-3 px-1">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex-shrink-0 flex items-center justify-center shadow-[0_0_8px_rgba(59,130,246,0.3)]">
                    <span className="text-white font-bold text-[9px]">YD</span>
                </div>
                <div className="flex items-center space-x-1.5 h-7 pt-1">
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            className="w-2 h-2 rounded-full bg-gray-500"
                            animate={{ y: [0, -4, 0], opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 1, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
                        />
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
