import React from 'react';
import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from 'framer-motion';
import { ExternalLink, ArrowUpRight, Lock } from 'lucide-react';
import { PROJECTS } from '../constants';

const getDisplayUrl = (link: string) => {
    try {
        const parsed = new URL(link);
        return `${parsed.hostname}${parsed.pathname === '/' ? '' : parsed.pathname}`;
    } catch {
        return link;
    }
};

const BrowserPreview: React.FC<{
    image: string;
    title: string;
    link: string;
    heightClass?: string;
}> = ({ image, title, link, heightClass = 'h-52 sm:h-60' }) => {
    const displayUrl = getDisplayUrl(link);

    return (
        <div className="relative bg-[#14171D] p-3.5 sm:p-4 overflow-hidden">
            {/* Browser Window Frame */}
            <div className="relative rounded-lg overflow-hidden border border-white/10 shadow-xl shadow-black/40 bg-[#111317]">
                {/* Top Chrome Bar */}
                <div className="flex items-center justify-between gap-3 px-3 py-2 bg-[#171A21] border-b border-white/[0.08]">
                    <div className="flex items-center gap-1.5 shrink-0">
                        <span className="w-2 h-2 rounded-full bg-zinc-600" />
                        <span className="w-2 h-2 rounded-full bg-zinc-600" />
                        <span className="w-2 h-2 rounded-full bg-zinc-600" />
                    </div>

                    <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#111317] border border-white/[0.07] text-[10px] font-mono text-zinc-400 truncate max-w-[75%]">
                        <Lock size={9} className="text-[#93B4D4] shrink-0" />
                        <span className="truncate">{displayUrl}</span>
                    </div>

                    <span className="w-6 shrink-0" />
                </div>

                {/* Screenshot Viewport with Subtle Charcoal Glaze */}
                <div className={`relative ${heightClass} overflow-hidden bg-[#111317]`}>
                    <img
                        src={image}
                        alt={title}
                        width="800"
                        height="500"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top brightness-[0.88] contrast-[1.03] saturate-[0.92] group-hover:brightness-[0.96] group-hover:scale-[1.03] transition-all duration-700"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111317]/45 via-transparent to-[#111317]/10" />
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
                </div>
            </div>
        </div>
    );
};

const ProjectCard: React.FC<{ project: any; idx: number; featured?: boolean }> = ({ project, idx, featured = false }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
    }

    const spotlight = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, rgba(147, 180, 212, 0.07), transparent 75%)`;
    const ctaLabel = project.link.includes('github.com') ? 'Explore Repo' : 'Explore Live';

    if (featured) {
        return (
            <motion.div
                layout
                onMouseMove={handleMouseMove}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-[#171A21] rounded-xl overflow-hidden border border-white/10 hover:border-[#93B4D4]/40 transition-all grid lg:grid-cols-12 mb-8 shadow-xl shadow-black/25"
            >
                <motion.div
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
                    style={{ background: spotlight }}
                />

                <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-white/[0.08] z-10">
                    <BrowserPreview
                        image={project.image}
                        title={project.title}
                        link={project.link}
                        heightClass="h-60 sm:h-72 lg:h-[340px]"
                    />
                </div>

                <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between relative z-10">
                    <div>
                        <div className="flex flex-wrap gap-1.5 mb-5">
                            {project.tags.map((tag: string) => (
                                <span
                                    key={tag}
                                    className="font-mono text-[10px] uppercase tracking-wider text-[#93B4D4] py-1 px-2.5 bg-[#93B4D4]/10 rounded border border-[#93B4D4]/25"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-[#F4F1EA] tracking-tight">
                            {project.title}
                        </h3>
                        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-8">
                            {project.description}
                        </p>
                    </div>

                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 w-fit px-6 py-3 bg-[#93B4D4]/15 hover:bg-[#93B4D4] text-[#93B4D4] hover:text-[#111317] border border-[#93B4D4]/35 hover:border-[#93B4D4] rounded-lg font-semibold text-sm transition-all group/link"
                    >
                        <span>{ctaLabel}</span>
                        <ArrowUpRight size={16} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            layout
            onMouseMove={handleMouseMove}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.38, delay: idx * 0.05 }}
            className="group relative bg-[#171A21] rounded-xl overflow-hidden border border-white/10 hover:border-[#93B4D4]/40 transition-all flex flex-col shadow-lg shadow-black/20"
        >
            <motion.div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
                style={{ background: spotlight }}
            />

            <div className="border-b border-white/[0.08] z-10">
                <BrowserPreview
                    image={project.image}
                    title={project.title}
                    link={project.link}
                    heightClass="h-48 sm:h-56"
                />
            </div>

            <div className="p-7 flex-1 flex flex-col relative z-10">
                <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag: string) => (
                        <span
                            key={tag}
                            className="font-mono text-[10px] uppercase tracking-wider text-zinc-300 py-1 px-2.5 bg-white/[0.04] rounded border border-white/10"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-3 text-[#F4F1EA] tracking-tight group-hover:text-[#93B4D4] transition-colors">
                    {project.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6 flex-1">
                    {project.description}
                </p>
                <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#93B4D4] hover:text-[#F4F1EA] transition-colors group/link uppercase tracking-widest pt-4 border-t border-white/[0.08]"
                >
                    <span>{ctaLabel}</span>
                    <ArrowUpRight size={14} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
            </div>
        </motion.div>
    );
};

const Projects: React.FC = () => {
    const [filter, setFilter] = React.useState('All');
    const categories = ['All', 'ReactJS', 'Typescript', 'Micro-frontend', 'GenAI'];

    const filteredProjects = filter === 'All'
        ? PROJECTS
        : PROJECTS.filter((project) => project.tags.includes(filter));

    const [featured, ...rest] = filteredProjects;

    return (
        <section id="projects" className="py-20 md:py-28 px-6 relative border-b border-white/[0.08] bg-[#111317]">
            <div className="container mx-auto max-w-6xl">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#93B4D4] mb-2">Projects</p>
                        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F1EA] mb-3">
                            Built to Scale
                        </h2>
                        <p className="text-zinc-400 max-w-xl text-base leading-relaxed">
                            A curated collection of projects where architecture meets performance and design.
                        </p>
                    </div>
                    <a
                        href="https://github.com/Official-Spsingh?tab=repositories"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#93B4D4] hover:text-[#F4F1EA] border-b border-[#93B4D4]/30 hover:border-[#F4F1EA] pb-1.5 transition-colors group"
                    >
                        <span>Explore Ecosystem</span>
                        <ExternalLink size={14} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                </div>

                <div className="flex flex-nowrap gap-2 mb-10 overflow-x-auto no-scrollbar pb-1">
                    {categories.map((cat) => {
                        const isActive = filter === cat;
                        return (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`relative isolate shrink-0 whitespace-nowrap px-4 py-2 rounded-lg text-xs font-medium transition-colors border ${
                                    isActive
                                        ? 'text-[#111317] border-[#93B4D4] font-semibold'
                                        : 'bg-[#171A21] border-white/10 text-zinc-300 hover:border-white/25 hover:text-[#F4F1EA]'
                                }`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="projects-filter-pill"
                                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                        className="absolute inset-0 bg-[#93B4D4] rounded-[7px] z-0"
                                    />
                                )}
                                <span className="relative z-10">{cat}</span>
                            </button>
                        );
                    })}
                </div>

                <AnimatePresence mode="popLayout">
                    {featured && (
                        <ProjectCard key={`featured-${featured.title}`} project={featured} idx={0} featured />
                    )}
                </AnimatePresence>

                {rest.length > 0 && (
                    <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                        <AnimatePresence mode="popLayout">
                            {rest.map((project, idx) => (
                                <ProjectCard key={project.title} project={project} idx={idx} />
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Projects;
