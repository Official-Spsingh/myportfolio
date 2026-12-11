import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FOCUS_AREAS = [
    {
        id: 'mfe',
        title: 'Micro-Frontend & Scalable UI Systems',
        summary: 'Transitioned monolithic enterprise products to modular micro-frontend architectures in React & TypeScript—achieving 40% faster performance and 25% higher engagement.'
    },
    {
        id: 'mern',
        title: 'Full-Stack MERN & Next.js Engineering',
        summary: 'End-to-end ownership across React.js, Next.js, Node.js, Express, and MongoDB/MySQL—bridging high-craft UI with resilient REST APIs and microservices.'
    },
    {
        id: 'lead',
        title: 'Engineering Leadership & Governance',
        summary: 'Leading cross-functional teams of 10+ developers—establishing engineering standards, architecture reviews, code review practices, and release governance.'
    },
    {
        id: 'ai',
        title: 'Agentic AI & No-Code Platforms',
        summary: 'Databricks Certified Generative AI Engineer Associate shipping Ask Me (agentic analytics), Lumenore Studio, Instant (prompt-driven app builder), and visual Workflow automation.'
    }
];

const About: React.FC = () => {
    const [openId, setOpenId] = useState<string>('mfe');

    return (
        <section id="about" className="py-20 md:py-28 px-6 border-b border-white/[0.08] bg-[#14171D]">
            <div className="container mx-auto max-w-6xl">
                <div className="mb-12 md:mb-14">
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#93B4D4] mb-2">About</p>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#F4F1EA]">The Story So Far</h2>
                </div>

                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-6 lg:sticky lg:top-28"
                    >
                        <p className="text-xl sm:text-2xl text-zinc-200 leading-relaxed font-normal mb-10">
                            &ldquo;Technical Lead and Full Stack Engineer with <span className="text-[#93B4D4] font-semibold">7+ years of experience</span> architecting scalable MERN applications, micro-frontends, and enterprise BI platforms. Proven track record leading cross-functional teams of <span className="text-[#F4F1EA] font-medium">10+ developers</span> and shipping Generative AI products, agentic analytics systems, and no-code app builders.&rdquo;
                        </p>

                        <div className="grid grid-cols-3 border border-white/10 rounded-xl overflow-hidden bg-[#171A21]">
                            <div className="p-5 border-r border-white/10">
                                <div className="text-2xl sm:text-3xl font-bold text-[#F4F1EA]">7+</div>
                                <div className="text-xs text-zinc-400 mt-1">Years Experience</div>
                            </div>
                            <div className="p-5 border-r border-white/10">
                                <div className="text-2xl sm:text-3xl font-bold text-[#F4F1EA]">10+</div>
                                <div className="text-xs text-zinc-400 mt-1">Devs Mentored</div>
                            </div>
                            <div className="p-5">
                                <div className="text-2xl sm:text-3xl font-bold text-[#F4F1EA]">4</div>
                                <div className="text-xs text-zinc-400 mt-1">Excellence Awards</div>
                            </div>
                        </div>
                    </motion.div>

                    <div className="lg:col-span-6">
                        <div className="border-t border-white/10">
                            {FOCUS_AREAS.map((item) => {
                                const isOpen = openId === item.id;
                                return (
                                    <div key={item.id} className="border-b border-white/10">
                                        <button
                                            type="button"
                                            onClick={() => setOpenId(isOpen ? '' : item.id)}
                                            className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                                        >
                                            <span className={`text-base sm:text-lg font-semibold tracking-tight transition-colors ${isOpen ? 'text-[#F4F1EA]' : 'text-zinc-300 group-hover:text-white'}`}>
                                                {item.title}
                                            </span>
                                            <span className={`p-1.5 rounded-md border transition-colors shrink-0 ${isOpen ? 'border-[#93B4D4]/40 bg-[#93B4D4]/10 text-[#93B4D4]' : 'border-white/10 text-zinc-400 group-hover:text-white'}`}>
                                                {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                                            </span>
                                        </button>
                                        <AnimatePresence initial={false}>
                                            {isOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                                                    className="overflow-hidden"
                                                >
                                                    <p className="pb-5 pr-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                                                        {item.summary}
                                                    </p>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4 mt-6">
                            <div className="p-4 rounded-xl bg-[#171A21] border border-white/10">
                                <div className="text-xs text-zinc-500 mb-1">Certification</div>
                                <div className="text-sm font-semibold text-[#93B4D4]">Databricks GenAI Associate</div>
                            </div>
                            <div className="p-4 rounded-xl bg-[#171A21] border border-white/10">
                                <div className="text-xs text-zinc-500 mb-1">Location</div>
                                <div className="text-sm font-semibold text-zinc-200">Bhopal, India</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
