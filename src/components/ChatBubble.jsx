import { motion } from "framer-motion";
import clsx from "clsx";

export default function ChatBubble({ text, sender, delay = 0 }) {
    const isUser = sender === "user";

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.3, ease: "easeOut" }}
            className={clsx(
                "flex w-full relative z-10 py-3",
                isUser ? "justify-end" : "justify-start"
            )}
        >
            {isUser ? (
                <motion.div
                    whileHover={{ scale: 1.01 }}
                    className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white px-4 py-2.5 rounded-2xl rounded-br-sm max-w-[80%] md:max-w-[70%] text-[14px] leading-relaxed shadow-[0_4px_20px_rgba(59,130,246,0.25)]"
                >
                    {text.split('\n').map((line, i) => (
                        <span key={i} className="block mb-1 last:mb-0">{line}</span>
                    ))}
                </motion.div>
            ) : (
                <div className="flex w-full space-x-3 max-w-full text-[15px] leading-relaxed text-gray-300 px-0">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 flex-shrink-0 flex items-center justify-center mt-0.5 shadow-[0_0_10px_rgba(99,102,241,0.25)]">
                        <span className="text-white font-bold text-[8px] tracking-wider">YD</span>
                    </div>
                    <div className="flex-1 pt-0.5">
                        {text.split('\n').map((line, i) => (
                            <span key={i} className={clsx("block", line ? "mb-2" : "mb-1", "last:mb-0")}>
                                {line || "\u00A0"}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </motion.div>
    );
}
