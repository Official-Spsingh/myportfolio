import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Laptop, Server, Database, Layers, Cloud, Terminal, Users, Code2 } from 'lucide-react';
import { SKILLS } from '../constants';

const RADAR_DATA = [
    { subject: 'Frontend', fullMark: 100, A: 98 },
    { subject: 'Backend', fullMark: 100, A: 90 },
    { subject: 'Database', fullMark: 100, A: 88 },
    { subject: 'Architecture', fullMark: 100, A: 88 },
    { subject: 'Cloud', fullMark: 100, A: 80 },
    { subject: 'Leadership', fullMark: 100, A: 95 },
];

const RadarChart: React.FC = () => {
    const center = 140;
    const radius = 92;
    const angleStep = (Math.PI * 2) / RADAR_DATA.length;

    const points = RADAR_DATA.map((d, i) => {
        const x = center + (radius * (d.A / 100)) * Math.cos(i * angleStep - Math.PI / 2);
        const y = center + (radius * (d.A / 100)) * Math.sin(i * angleStep - Math.PI / 2);
        return `${x},${y}`;
    }).join(' ');

    const gridLevels = [0.25, 0.5, 0.75, 1];

    return (
        <div className="flex justify-center items-center py-4">
            <svg width="280" height="280" className="overflow-visible">
                {gridLevels.map((level) => (
                    <polygon
                        key={level}
                        points={RADAR_DATA.map((_, i) => {
                            const x = center + (radius * level) * Math.cos(i * angleStep - Math.PI / 2);
                            const y = center + (radius * level) * Math.sin(i * angleStep - Math.PI / 2);
                            return `${x},${y}`;
                        }).join(' ')}
                        fill="none"
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="1"
                    />
                ))}
                {RADAR_DATA.map((d, i) => {
                    const x = center + radius * Math.cos(i * angleStep - Math.PI / 2);
                    const y = center + radius * Math.sin(i * angleStep - Math.PI / 2);
                    return (
                        <line
                            key={d.subject}
                            x1={center} y1={center} x2={x} y2={y}
                            stroke="rgba(255,255,255,0.08)"
                            strokeWidth="1"
                        />
                    );
                })}
                {RADAR_DATA.map((d, i) => {
                    const x = center + (radius + 24) * Math.cos(i * angleStep - Math.PI / 2);
                    const y = center + (radius + 20) * Math.sin(i * angleStep - Math.PI / 2);
                    return (
                        <text
                            key={d.subject}
                            x={x} y={y}
                            textAnchor="middle"
                            className="font-mono text-[10px] uppercase tracking-wider fill-zinc-400"
                        >
                            {d.subject}
                        </text>
                    );
                })}
                <motion.polygon
                    points={points}
                    fill="rgba(147, 180, 212, 0.14)"
                    stroke="#93B4D4"
                    strokeWidth="2"
                    initial={{ opacity: 0, scale: 0.4 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                />
                {RADAR_DATA.map((d, i) => {
                    const x = center + (radius * (d.A / 100)) * Math.cos(i * angleStep - Math.PI / 2);
                    const y = center + (radius * (d.A / 100)) * Math.sin(i * angleStep - Math.PI / 2);
                    return <circle key={d.subject} cx={x} cy={y} r="3" fill="#F4F1EA" stroke="#93B4D4" strokeWidth="1.5" />;
                })}
            </svg>
        </div>
    );
};

const Skills: React.FC = () => {
    const [hoveredDomain, setHoveredDomain] = useState<string | null>(null);

    const getCategoryIcon = (title: string) => {
        switch (title) {
            case 'Frontend': return <Laptop size={16} />;
            case 'Backend': return <Server size={16} />;
            case 'Database': return <Database size={16} />;
            case 'Architecture':
            case 'Architecture & GenAI':
                return <Layers size={16} />;
            case 'Cloud & Devops': return <Cloud size={16} />;
            case 'Others':
            case 'Libraries & Testing':
                return <Terminal size={16} />;
            case 'Soft Skills':
            case 'Leadership & Governance':
                return <Users size={16} />;
            default: return <Code2 size={16} />;
        }
    };

    return (
        <section id="skills" className="py-20 md:py-28 px-6 bg-[#14171D] border-b border-white/[0.08]">
            <div className="container mx-auto max-w-6xl">
                <div className="mb-12 md:mb-16">
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#93B4D4] mb-2">Capabilities</p>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#F4F1EA]">Architecture &amp; Stack</h2>
                </div>

                <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
                    {/* Left Sticky Radar & Overview */}
                    <div className="lg:col-span-5 lg:sticky lg:top-28">
                        <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-8">
                            Seven years of hands-on production depth across frontend systems, distributed backend services, cloud infrastructure, and engineering leadership.
                        </p>

                        <div className="p-6 bg-[#171A21] border border-white/10 rounded-xl shadow-xl shadow-black/20">
                            <div className="text-xs font-medium text-zinc-400 pb-3 mb-2 border-b border-white/[0.08] flex justify-between">
                                <span className="text-[#93B4D4]">Competency Radar</span>
                                <span className="text-zinc-500">0 — 100</span>
                            </div>
                            <RadarChart />
                        </div>
                    </div>

                    {/* Right Structured Engineering Ledger */}
                    <div className="lg:col-span-7 border-t border-white/10">
                        {SKILLS.map((category, idx) => {
                            const isHighlighted = hoveredDomain === category.title;
                            return (
                                <motion.div
                                    key={category.title}
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: idx * 0.04 }}
                                    onMouseEnter={() => setHoveredDomain(category.title)}
                                    onMouseLeave={() => setHoveredDomain(null)}
                                    className={`py-6 border-b border-white/10 transition-colors px-3 -mx-3 rounded-lg ${
                                        isHighlighted ? 'bg-white/[0.025]' : ''
                                    }`}
                                >
                                    <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8">
                                        <div className="sm:w-44 shrink-0 flex items-center gap-3">
                                            <span className={`p-1.5 rounded-md border transition-colors ${
                                                isHighlighted
                                                    ? 'bg-[#93B4D4] text-[#111317] border-[#93B4D4]'
                                                    : 'bg-[#171A21] text-[#93B4D4] border-white/10'
                                            }`}>
                                                {getCategoryIcon(category.title)}
                                            </span>
                                            <h3 className="text-sm font-semibold text-[#F4F1EA] tracking-tight">
                                                {category.title}
                                            </h3>
                                        </div>

                                        <div className="flex flex-wrap gap-1.5 flex-1">
                                            {category.skills.map((skill) => (
                                                <span
                                                    key={skill}
                                                    className="px-2.5 py-1 bg-[#171A21] border border-white/[0.08] rounded text-xs text-zinc-300 hover:border-[#93B4D4]/40 hover:text-[#F4F1EA] transition-colors"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
