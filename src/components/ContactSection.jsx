import { motion } from "framer-motion";
import { contactLinks } from "../data/conversationData";

export default function ContactSection({ delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay }}
            className="flex flex-col gap-2.5 w-full mb-8"
        >
            {contactLinks.map((link, i) => {
                const Icon = link.icon;
                return (
                    <motion.a
                        key={i}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: delay + i * 0.06 }}
                        whileHover={{ x: 3 }}
                        className="group glass-card flex items-center justify-between px-4 py-3.5 rounded-xl"
                    >
                        <div className="flex items-center space-x-3 text-gray-300 text-[14px] font-medium">
                            <div className="p-2 rounded-lg bg-white/[0.04] group-hover:bg-gradient-to-br group-hover:from-blue-500/20 group-hover:to-indigo-500/10 transition-all duration-300">
                                <Icon size={16} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
                            </div>
                            <span>{link.name}</span>
                        </div>
                        <svg className="w-4 h-4 text-gray-600 group-hover:text-gray-300 transform group-hover:translate-x-0.5 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </motion.a>
                );
            })}
        </motion.div>
    );
}
