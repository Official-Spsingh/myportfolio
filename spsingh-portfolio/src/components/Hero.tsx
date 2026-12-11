import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import { SOCIAL_LINKS, PROFILE_IMAGE, RESUME, CONTACT_INFO } from '../constants';
import { SocialIcon, LinkedInIcon, GithubIcon, YoutubeIcon, InstagramIcon } from './Shared';
import Magnetic from './Magnetic';

const expoEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

const MARQUEE_ITEMS = [
    'SCALABLE ARCHITECTURE',
    'MICRO-FRONTENDS',
    'AGENTIC AI SYSTEMS',
    'ENGINEERING LEADERSHIP',
    'MERN & NEXT.JS',
    'RAG PIPELINES',
    'WORKFLOW AUTOMATION',
];

const Hero: React.FC = () => {
    return (
        <section
            id="home"
            className="min-h-screen flex flex-col justify-between pt-28 pb-0 relative overflow-hidden border-b border-white/[0.08]"
        >
            <div className="container mx-auto max-w-6xl px-6 flex-1 flex items-center pt-6 pb-14 md:py-16">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center w-full">
                    {/* Left Content */}
                    <div className="lg:col-span-7 text-center lg:text-left">
                        <motion.p
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: expoEase }}
                            className="text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#93B4D4] mb-5"
                        >
                            Technical Lead &amp; Full Stack Engineer
                        </motion.p>

                        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.18] tracking-tight text-[#F4F1EA] mb-6">
                            <span className="block overflow-hidden pb-2 -mb-2">
                                <motion.span
                                    className="block"
                                    initial={{ y: '100%' }}
                                    animate={{ y: '0%' }}
                                    transition={{ duration: 0.8, ease: expoEase, delay: 0.06 }}
                                >
                                    Shubham Pratap
                                </motion.span>
                            </span>
                            <span className="block overflow-hidden pb-5 -mb-4">
                                <motion.span
                                    className="block text-[#93B4D4]"
                                    initial={{ y: '100%' }}
                                    animate={{ y: '0%' }}
                                    transition={{ duration: 0.8, ease: expoEase, delay: 0.16 }}
                                >
                                    Singh.
                                </motion.span>
                            </span>
                        </h1>

                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, ease: expoEase, delay: 0.24 }}
                            className="text-base sm:text-lg md:text-xl text-zinc-400 mb-9 max-w-xl mx-auto lg:mx-0 leading-relaxed"
                        >
                            7+ years architecting scalable MERN platforms, micro-frontends, and enterprise BI systems. Leading cross-functional teams of 10+ developers to ship Generative AI and agentic analytics products.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, ease: expoEase, delay: 0.32 }}
                            className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3.5 mb-10"
                        >
                            <Magnetic className="w-full sm:w-auto">
                                <a
                                    href={`tel:${CONTACT_INFO.phone}`}
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#F4F1EA] hover:bg-white text-[#111317] rounded-lg font-semibold text-sm transition-all group active:scale-[0.98]"
                                >
                                    <span>Let&apos;s Talk</span>
                                    <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                </a>
                            </Magnetic>
                            <a
                                href={RESUME}
                                download="Shubham Pratap Singh Resume"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#171A21] hover:bg-[#1E222B] border border-white/10 hover:border-white/25 rounded-lg font-semibold text-sm transition-all active:scale-[0.98] text-[#F4F1EA]"
                            >
                                <Download size={16} />
                                <span>Download CV</span>
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.7, delay: 0.42 }}
                            className="flex items-center justify-center lg:justify-start gap-3"
                        >
                            <SocialIcon href={SOCIAL_LINKS.linkedin} label="LinkedIn"><LinkedInIcon /></SocialIcon>
                            <SocialIcon href={SOCIAL_LINKS.github} label="GitHub"><GithubIcon /></SocialIcon>
                            <SocialIcon href={SOCIAL_LINKS.youtube} label="YouTube"><YoutubeIcon /></SocialIcon>
                            <SocialIcon href={SOCIAL_LINKS.instagram} label="Instagram"><InstagramIcon /></SocialIcon>
                        </motion.div>
                    </div>

                    {/* Right Portrait */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.85, ease: expoEase, delay: 0.15 }}
                        className="lg:col-span-5 flex justify-center lg:justify-end"
                    >
                        <div className="relative w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[420px]">
                            <div className="p-2.5 bg-[#171A21] border border-white/10 rounded-2xl shadow-2xl shadow-black/40">
                                <div className="aspect-[4/4.3] rounded-xl overflow-hidden bg-[#111317] relative group">
                                    <img
                                        src={PROFILE_IMAGE}
                                        alt="Shubham Pratap Singh"
                                        width="450"
                                        height="480"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#111317]/60 via-transparent to-transparent pointer-events-none" />
                                </div>
                                <div className="flex items-center justify-between px-2 pt-3 pb-1 text-xs text-zinc-400">
                                    <span className="font-medium text-zinc-200">Lumenore · Netlink</span>
                                    <span>{CONTACT_INFO.location}</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scrolling Domain Labels Strip */}
            <div className="w-full border-t border-white/[0.08] bg-[#14171D]/90 py-3.5 overflow-hidden relative z-10">
                <motion.div
                    className="flex whitespace-nowrap gap-10"
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{ repeat: Infinity, ease: 'linear', duration: 28 }}
                >
                    {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
                        <span
                            key={i}
                            className="font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-400 flex items-center gap-10"
                        >
                            <span>{item}</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-[#93B4D4]/70" />
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
