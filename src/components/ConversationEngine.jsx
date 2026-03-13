"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { conversationData } from "../data/conversationData";
import ChatBubble from "./ChatBubble";
import TypingIndicator from "./TypingIndicator";
import SkillsSection from "./SkillsSection";
import ExperienceSection from "./ExperienceSection";
import SummarySection from "./SummarySection";
import MetricsSection from "./MetricsSection";
import { AchievementsSection, EducationSection } from "./Cards";
import ContactSection from "./ContactSection";
import ParticleBackground from "./ParticleBackground";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { Send, Sparkles, ChevronDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ConversationEngine() {
    const [progress, setProgress] = useState(0);
    const containerRef = useRef(null);
    const scrollRef = useRef(null);

    // Interactive 3D tilt
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const tiltX = useSpring(mouseY, { stiffness: 80, damping: 30 });
    const tiltY = useSpring(mouseX, { stiffness: 80, damping: 30 });

    const handleMouseMove = (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 6;
        const y = (e.clientY / window.innerHeight - 0.5) * -6;
        mouseX.set(x);
        mouseY.set(y);
    };

    const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0); };

    const { scrollYProgress } = useScroll();
    const scale = useTransform(scrollYProgress, [0, 0.05], [0.92, 1]);

    useEffect(() => {
        const trigger = ScrollTrigger.create({
            trigger: scrollRef.current,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => setProgress(Math.round(self.progress * 100)),
        });
        return () => trigger.kill();
    }, []);

    const activeMessages = conversationData.filter((msg) => progress >= msg.triggerProgress);
    const nextMessage = conversationData[activeMessages.length];
    const isTyping = nextMessage && nextMessage.sender === "developer" && progress >= nextMessage.triggerProgress - 3;
    const nextUserMessage = conversationData.find(msg => msg.sender === "user" && msg.triggerProgress > progress);
    const inputValue = nextUserMessage ? nextUserMessage.text : (progress > 95 ? "Thanks for chatting!" : "Message Yash...");

    useEffect(() => {
        if (containerRef.current && activeMessages.length > 0) {
            const lastMsgElement = containerRef.current.lastElementChild;
            if (lastMsgElement) {
                lastMsgElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    }, [activeMessages.length, isTyping]);

    // SCROLL BRIDGE: Propagate scroll events from inside the chat to the main window
    // This allows progress tracking to work even when over the chat window
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        // Desktop Wheel Support
        const handleWheel = (e) => {
            window.scrollBy({ top: e.deltaY, behavior: 'auto' });
        };

        // Mobile Touch Support
        let startY = 0;
        const handleTouchStart = (e) => {
            startY = e.touches[0].pageY;
        };
        const handleTouchMove = (e) => {
            const currentY = e.touches[0].pageY;
            const deltaY = startY - currentY;
            window.scrollBy(0, deltaY);
            startY = currentY;
        };

        container.addEventListener('wheel', handleWheel, { passive: true });
        container.addEventListener('touchstart', handleTouchStart, { passive: true });
        container.addEventListener('touchmove', handleTouchMove, { passive: true });

        return () => {
            container.removeEventListener('wheel', handleWheel);
            container.removeEventListener('touchstart', handleTouchStart);
            container.removeEventListener('touchmove', handleTouchMove);
        };
    }, []);

    const renderComponent = (name) => {
        switch (name) {
            case "SkillsSection": return <SkillsSection />;
            case "ExperienceSection": return <ExperienceSection />;
            case "AchievementsSection": return <AchievementsSection />;
            case "EducationSection": return <EducationSection />;
            case "ContactSection": return <ContactSection />;
            case "SummarySection": return <SummarySection />;
            case "MetricsSection": return <MetricsSection />;
            default: return null;
        }
    };

    return (
        <div
            className="relative w-full min-h-screen font-sans"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Scroll Progress Bar — thin gradient bar at top */}
            <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent">
                <motion.div
                    className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 origin-left shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                    style={{ scaleX: progress / 100 }}
                    transition={{ duration: 0.1, ease: "linear" }}
                />
            </div>

            <ParticleBackground scrollProgress={progress} />
            <div ref={scrollRef} className="h-[750vh] w-full" />

            {/* Fixed Chat Window */}
            <div className="fixed inset-0 pointer-events-none flex items-center justify-center p-2 sm:p-5 z-10">
                <motion.div
                    style={{ scale, rotateX: tiltX, rotateY: tiltY, willChange: "transform" }}
                    className="w-full max-w-[800px] h-[calc(100dvh-16px)] sm:h-full pointer-events-auto flex flex-col overflow-hidden relative rounded-3xl border border-white/[0.08] shadow-[0_25px_80px_-10px_rgba(0,0,0,0.8)]"
                >
                    {/* Background layers */}
                    <div className="absolute inset-0 bg-[#08080e] z-0" />
                    <div className="absolute inset-0 bg-gradient-to-b from-blue-600/[0.03] via-transparent to-purple-600/[0.03] z-0" />

                    {/* Header */}
                    <div className="relative z-20 flex items-center justify-between px-5 py-3.5 bg-white/[0.02] border-b border-white/[0.06] backdrop-blur-xl">
                        <div className="flex items-center space-x-3">
                            {/* Animated avatar ring */}
                            <div className="relative">
                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.3)]">
                                    <span className="text-white font-bold text-[11px] tracking-wider">YD</span>
                                </div>
                                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[#08080e] shadow-[0_0_6px_rgba(52,211,153,0.6)]" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-white font-semibold text-[15px] leading-tight">Yash Desai</span>
                                <span className="text-gray-500 text-[11px] leading-tight mt-0.5 hidden sm:block">Software Engineer · Thomson Reuters</span>
                                <span className="text-gray-500 text-[11px] leading-tight mt-0.5 sm:hidden">Software Engineer</span>
                            </div>
                        </div>
                        <div className="flex items-center space-x-3">
                            {/* Scroll percentage indicator */}
                            <div className="hidden sm:flex items-center space-x-2 px-2 py-1 bg-white/[0.04] rounded-lg border border-white/[0.06]">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-tighter">Live System</span>
                            </div>
                            <span className="text-[11px] font-mono text-gray-500 tabular-nums">{progress}%</span>
                            <div className="flex items-center space-x-1.5">
                                <div className="w-3 h-3 rounded-full bg-[#ff5f56] hover:brightness-125 transition cursor-pointer" />
                                <div className="w-3 h-3 rounded-full bg-[#ffbd2e] hover:brightness-125 transition cursor-pointer" />
                                <div className="w-3 h-3 rounded-full bg-[#27c93f] hover:brightness-125 transition cursor-pointer" />
                            </div>
                        </div>
                    </div>

                    {/* Chat Area — auto scroll but hidden bar */}
                    <div
                        ref={containerRef}
                        className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 relative z-10"
                        style={{ scrollBehavior: 'smooth' }}
                    >
                        {/* Intro Prompt */}
                        {progress < 2 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex flex-col justify-center items-center h-[50vh] text-center space-y-6"
                            >
                                {/* Animated gradient orb */}
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
                                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                    className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 opacity-20 blur-xl"
                                />
                                <div className="space-y-3 -mt-10">
                                    <h2 className="text-2xl font-bold text-gradient">
                                        Hi, I'm Yash
                                    </h2>
                                    <p className="text-gray-500 text-sm max-w-[300px] leading-relaxed">
                                        Scroll down to explore my interactive portfolio
                                    </p>
                                </div>
                                <motion.div
                                    animate={{ y: [0, 8, 0] }}
                                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                                >
                                    <ChevronDown size={20} className="text-gray-600" />
                                </motion.div>
                            </motion.div>
                        )}

                        {activeMessages.map((msg) => {
                            if (msg.component) {
                                return (
                                    <div key={msg.id} className="w-full flex justify-start py-3">
                                        <div className="flex w-full space-x-3 max-w-full">
                                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 flex-shrink-0 flex items-center justify-center mt-1 shadow-[0_0_10px_rgba(99,102,241,0.25)]">
                                                <span className="text-white font-bold text-[8px] tracking-wider">YD</span>
                                            </div>
                                            <div className="flex-1 w-0">
                                                {msg.text && (
                                                    <p className="text-[15px] text-gray-300 leading-relaxed mb-3">{msg.text}</p>
                                                )}
                                                {renderComponent(msg.component)}
                                            </div>
                                        </div>
                                    </div>
                                );
                            }
                            return (
                                <ChatBubble key={msg.id} text={msg.text} sender={msg.sender} />
                            );
                        })}

                        {isTyping && <TypingIndicator />}
                    </div>

                    {/* Premium Input Box */}
                    <div className="relative z-20 px-4 py-3 bg-white/[0.02] border-t border-white/[0.06] backdrop-blur-xl">
                        <div className="flex items-center w-full bg-white/[0.04] rounded-2xl px-4 py-3 border border-white/[0.06] hover:border-white/[0.1] transition-colors focus-within:border-blue-500/30 focus-within:shadow-[0_0_20px_rgba(59,130,246,0.1)]">
                            <Sparkles size={16} className="text-gray-600 mr-3 flex-shrink-0" />
                            <div className="flex-1 flex items-center h-[24px] overflow-hidden">
                                <motion.span
                                    key={inputValue}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-gray-400 text-[14px] truncate"
                                >
                                    {inputValue}
                                </motion.span>
                                {nextUserMessage && (
                                    <motion.span
                                        animate={{ opacity: [1, 0, 1] }}
                                        transition={{ repeat: Infinity, duration: 0.8 }}
                                        className="ml-0.5 w-[2px] h-4 bg-blue-400 inline-block rounded-full"
                                    />
                                )}
                            </div>
                            <button className={`ml-2 flex items-center justify-center w-8 h-8 rounded-xl transition-all duration-300 ${nextUserMessage ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]' : 'bg-white/[0.06] text-gray-600'}`}>
                                <Send size={14} />
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
