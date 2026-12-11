import React from 'react';

const Footer: React.FC = () => {
    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const navHeight = 80;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <footer className="py-10 px-6 relative border-t border-white/[0.08] bg-[#111317]">
            <div className="container mx-auto max-w-6xl">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex flex-col items-center md:items-start gap-1.5">
                        <a
                            href="#home"
                            onClick={(e) => handleNavClick(e, '#home')}
                            className="text-xl font-bold tracking-tight text-[#F4F1EA] hover:opacity-80 transition-opacity"
                        >
                            spsingh<span className="text-[#93B4D4]">.</span>
                        </a>
                        <p className="text-zinc-500 text-xs">
                            Technical Lead &amp; Full Stack Engineer · Bhopal, India
                        </p>
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-1 text-center md:text-right">
                        <div className="text-xs text-zinc-500">
                            &copy; {new Date().getFullYear()} Shubham Pratap Singh
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
