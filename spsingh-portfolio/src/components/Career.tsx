import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, GraduationCap, ChevronRight, Award as AwardIcon, BadgeCheck } from 'lucide-react';
import { CAREER_HISTORY, EDUCATION, CERTIFICATIONS, AWARDS } from '../constants';

const Career: React.FC = () => {
    const [selectedIdx, setSelectedIdx] = useState<number | null>(0);
    const desktopIdx = selectedIdx ?? 0;
    const activeExp = CAREER_HISTORY[desktopIdx];

    return (
        <section id="career" className="py-20 md:py-28 px-6 relative border-b border-white/[0.08] bg-[#111317]">
            <div className="container mx-auto max-w-6xl">
                <div className="mb-12 md:mb-16">
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#93B4D4] mb-2">Experience &amp; Credentials</p>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#F4F1EA]">Professional Journey</h2>
                </div>

                {/* Experience: Inline Accordion on Mobile / Split Panel on Desktop */}
                <div className="mb-20">
                    <div className="flex items-center gap-2.5 text-sm font-medium text-zinc-300 mb-6">
                        <Briefcase size={16} className="text-[#93B4D4]" />
                        <span>7-Year Progression at Lumenore (2019 — Present)</span>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-6 items-stretch">
                        {/* Role Selector (Expands Inline on < lg) */}
                        <div className="lg:col-span-5 flex flex-col border border-white/10 rounded-xl overflow-hidden bg-[#171A21]">
                            {CAREER_HISTORY.map((exp, idx) => {
                                const isExpandedMobile = selectedIdx === idx;
                                const isActiveDesktop = desktopIdx === idx;
                                return (
                                    <div key={idx} className="border-b last:border-b-0 border-white/[0.07]">
                                        <button
                                            type="button"
                                            onClick={() => setSelectedIdx(isExpandedMobile ? null : idx)}
                                            className={`relative w-full text-left px-5 py-4 transition-colors flex items-center justify-between gap-4 ${
                                                isExpandedMobile || isActiveDesktop ? 'bg-white/[0.05]' : 'hover:bg-white/[0.02]'
                                            }`}
                                        >
                                            {isActiveDesktop && (
                                                <motion.div
                                                    layoutId="career-active-bar"
                                                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                                    className="hidden lg:block absolute left-0 top-0 bottom-0 w-[3px] bg-[#93B4D4]"
                                                />
                                            )}
                                            {isExpandedMobile && (
                                                <span className="lg:hidden absolute left-0 top-0 bottom-0 w-[3px] bg-[#93B4D4]" />
                                            )}
                                            <div className="min-w-0">
                                                <div className={`text-sm font-semibold truncate mb-0.5 ${
                                                    isExpandedMobile || isActiveDesktop ? 'text-[#F4F1EA]' : 'text-zinc-300'
                                                }`}>
                                                    {exp.role}
                                                </div>
                                                <div className="text-xs text-zinc-500">
                                                    {exp.period}
                                                </div>
                                            </div>
                                            <ChevronRight
                                                size={15}
                                                className={`shrink-0 transition-transform duration-200 ${
                                                    isExpandedMobile
                                                        ? 'rotate-90 lg:rotate-0 text-[#93B4D4]'
                                                        : isActiveDesktop
                                                            ? 'lg:translate-x-0.5 text-[#93B4D4]'
                                                            : 'text-zinc-600'
                                                }`}
                                            />
                                        </button>

                                        {/* Inline Mobile Detail Drawer */}
                                        <AnimatePresence initial={false}>
                                            {isExpandedMobile && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                                    className="lg:hidden overflow-hidden bg-[#14171D]/80"
                                                >
                                                    <div className="px-5 pb-5 pt-3 border-t border-white/[0.06] space-y-2.5">
                                                        <div>
                                                            <div className="text-sm font-medium text-zinc-200">
                                                                {exp.company}
                                                            </div>
                                                            <div className="text-xs text-zinc-500">
                                                                {exp.department}
                                                            </div>
                                                        </div>
                                                        {exp.highlights && exp.highlights.length > 0 && (
                                                            <ul className="space-y-1.5 pt-1">
                                                                {exp.highlights.map((item, hIdx) => (
                                                                    <li key={hIdx} className="text-xs text-zinc-300 leading-relaxed flex items-start gap-2">
                                                                        <span className="w-1.5 h-1.5 rounded-full bg-[#93B4D4] mt-1.5 shrink-0" />
                                                                        <span>{item}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        )}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Desktop Right Role Detail */}
                        <div className="hidden lg:flex lg:col-span-7 bg-[#171A21] border border-white/10 rounded-xl p-10 flex-col justify-between">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={desktopIdx}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                    className="flex-1 flex flex-col justify-between"
                                >
                                    <div>
                                        <span className="inline-block px-3 py-1 rounded-md bg-white/[0.04] border border-white/10 text-xs font-medium text-[#93B4D4] mb-5">
                                            {activeExp.period}
                                        </span>
                                        <h3 className="text-3xl font-bold text-[#F4F1EA] tracking-tight mb-1.5">
                                            {activeExp.role}
                                        </h3>
                                        <div className="text-base text-zinc-300 font-medium mb-1">
                                            {activeExp.company}
                                        </div>
                                        <div className="text-xs text-zinc-500 mb-6">
                                            {activeExp.department}
                                        </div>

                                        {activeExp.highlights && activeExp.highlights.length > 0 && (
                                            <ul className="space-y-2.5 border-t border-white/[0.08] pt-5">
                                                {activeExp.highlights.map((item, hIdx) => (
                                                    <li key={hIdx} className="text-sm text-zinc-300 leading-relaxed flex items-start gap-3">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-[#93B4D4] mt-2 shrink-0" />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>

                                    <div className="mt-8 pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                                        {[...CAREER_HISTORY].reverse().map((item, i) => {
                                            const originalIndex = CAREER_HISTORY.length - 1 - i;
                                            const active = originalIndex === desktopIdx;
                                            return (
                                                <React.Fragment key={item.role}>
                                                    <button
                                                        type="button"
                                                        onClick={() => setSelectedIdx(originalIndex)}
                                                        className={`transition-colors ${active ? 'text-[#93B4D4] font-semibold' : 'hover:text-zinc-300'}`}
                                                    >
                                                        {item.role}
                                                    </button>
                                                    {i < CAREER_HISTORY.length - 1 && <span>→</span>}
                                                </React.Fragment>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Education */}
                <div className="mb-16">
                    <div className="flex items-center gap-2.5 text-sm font-medium text-zinc-300 mb-6">
                        <GraduationCap size={16} className="text-[#93B4D4]" />
                        <span>Academics</span>
                    </div>

                    <div className="grid md:grid-cols-3 gap-5">
                        {EDUCATION.map((edu, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 14 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: idx * 0.08 }}
                                className="p-6 bg-[#171A21] border border-white/10 rounded-xl hover:border-white/25 transition-colors flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2 mb-4">
                                        <span className="text-xs text-zinc-400">{edu.period}</span>
                                        <span className="text-xs font-semibold text-[#93B4D4]">{edu.score}</span>
                                    </div>
                                    <h4 className="text-lg font-bold text-[#F4F1EA] mb-1">{edu.degree}</h4>
                                    <div className="text-sm text-zinc-300">{edu.institution}</div>
                                </div>
                                <div className="text-xs text-zinc-500 mt-4 pt-3 border-t border-white/[0.07]">
                                    {edu.location}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Certifications & Awards */}
                <div className="grid md:grid-cols-12 gap-6">
                    {/* Certification */}
                    <div className="md:col-span-5">
                        <div className="flex items-center gap-2.5 text-sm font-medium text-zinc-300 mb-5">
                            <BadgeCheck size={16} className="text-[#93B4D4]" />
                            <span>Certifications</span>
                        </div>
                        <div className="space-y-4">
                            {CERTIFICATIONS.map((cert, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 14 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.45 }}
                                    className="p-6 bg-[#171A21] border border-[#93B4D4]/25 rounded-xl flex flex-col justify-between"
                                >
                                    <div className="flex items-center justify-between gap-2 mb-3">
                                        <span className="text-xs font-semibold text-[#93B4D4] uppercase tracking-wider">
                                            {cert.issuer}
                                        </span>
                                        <span className="text-xs text-zinc-400">{cert.date}</span>
                                    </div>
                                    <h4 className="text-lg font-bold text-[#F4F1EA]">{cert.title}</h4>
                                    {cert.details && (
                                        <p className="text-xs text-zinc-400 mt-2.5 leading-relaxed">
                                            {cert.details}
                                        </p>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Awards */}
                    <div className="md:col-span-7">
                        <div className="flex items-center gap-2.5 text-sm font-medium text-zinc-300 mb-5">
                            <AwardIcon size={16} className="text-[#93B4D4]" />
                            <span>Awards &amp; Recognition</span>
                        </div>
                        <div className="bg-[#171A21] border border-white/10 rounded-xl overflow-hidden">
                            {AWARDS.map((award, idx) => (
                                <div
                                    key={idx}
                                    className="px-6 py-4 border-b last:border-b-0 border-white/[0.07] flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                                >
                                    <span className="text-sm font-semibold text-[#F4F1EA]">{award.title}</span>
                                    <span className="text-xs text-[#93B4D4] font-medium shrink-0">{award.date}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Career;
