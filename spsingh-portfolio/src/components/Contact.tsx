import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, Copy, Check } from 'lucide-react';
import axios from 'axios';
import confetti from 'canvas-confetti';
import { SOCIAL_LINKS, CONTACT_INFO } from '../constants';
import { SocialIcon, LinkedInIcon, GithubIcon, YoutubeIcon, InstagramIcon } from './Shared';

const Contact: React.FC = () => {
    const [name, setname] = useState('');
    const [email, setemail] = useState('');
    const [msg, setmessage] = useState('');
    const [loading, setloading] = useState(false);
    const [sent, setSent] = useState(false);
    const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

    const handleCopy = (value: string, field: 'email' | 'phone') => {
        navigator.clipboard?.writeText(value);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 1800);
    };

    const sendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        setloading(true);
        if (name.length && email.length && msg.length) {
            let obj = {
                "name": name,
                "email": email,
                "message": msg
            };
            axios.post('https://shimmering-alignment-production-2b7b.up.railway.app/send-email', obj).then(res => {
                if (res.status === 200 || res.status === 201) {
                    setname('');
                    setemail('');
                    setmessage('');
                    setloading(false);
                    setSent(true);
                    confetti({
                        particleCount: 120,
                        spread: 70,
                        origin: { y: 0.6 },
                        colors: ['#F4F1EA', '#93B4D4', '#71717A']
                    });
                    setTimeout(() => {
                        setSent(false);
                    }, 3000);
                } else {
                    setloading(false);
                    alert("Failed to send message. Please try again later.");
                }
            })
                .catch(err => {
                    console.error('Email API Error:', err);
                    setloading(false);
                    alert("An error occurred while sending the message. Please check your connection or try again later.");
                });
        } else {
            setloading(false);
        }
    };

    return (
        <section id="contact" className="py-20 md:py-28 px-6 relative bg-[#14171D]">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="grid lg:grid-cols-12 gap-14 lg:gap-20 items-start"
                >
                    {/* Left Column */}
                    <div className="lg:col-span-5">
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#93B4D4] mb-2">Contact</p>
                        <h2 className="text-4xl sm:text-5xl font-bold mb-5 leading-tight tracking-tight text-[#F4F1EA]">
                            Let&apos;s <span className="text-[#93B4D4]">Connect.</span>
                        </h2>
                        <p className="text-zinc-400 text-base md:text-lg mb-10 leading-relaxed">
                            Discussing product engineering, high-performance web systems, or leadership opportunities? Drop a message.
                        </p>

                        <div className="border-t border-white/10 mb-10">
                            <div className="flex items-center justify-between gap-3 py-4 border-b border-white/10">
                                <div className="flex items-center gap-3.5 min-w-0">
                                    <Mail size={16} className="text-[#93B4D4] shrink-0" />
                                    <a href={`mailto:${CONTACT_INFO.email}`} className="text-sm sm:text-base font-medium text-zinc-200 hover:text-[#F4F1EA] transition-colors truncate">
                                        {CONTACT_INFO.email}
                                    </a>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                                    aria-label="Copy email"
                                    className="p-2 rounded-md text-zinc-400 hover:text-[#F4F1EA] hover:bg-white/[0.06] transition-colors shrink-0"
                                >
                                    {copiedField === 'email' ? <Check size={14} className="text-[#93B4D4]" /> : <Copy size={14} />}
                                </button>
                            </div>

                            <div className="flex items-center justify-between gap-3 py-4 border-b border-white/10">
                                <div className="flex items-center gap-3.5 min-w-0">
                                    <Phone size={16} className="text-[#93B4D4] shrink-0" />
                                    <a href={`tel:${CONTACT_INFO.phone}`} className="text-sm sm:text-base font-medium text-zinc-200 hover:text-[#F4F1EA] transition-colors">
                                        {CONTACT_INFO.phone}
                                    </a>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => handleCopy(CONTACT_INFO.phone, 'phone')}
                                    aria-label="Copy phone"
                                    className="p-2 rounded-md text-zinc-400 hover:text-[#F4F1EA] hover:bg-white/[0.06] transition-colors shrink-0"
                                >
                                    {copiedField === 'phone' ? <Check size={14} className="text-[#93B4D4]" /> : <Copy size={14} />}
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <SocialIcon href={SOCIAL_LINKS.linkedin} label="LinkedIn"><LinkedInIcon /></SocialIcon>
                            <SocialIcon href={SOCIAL_LINKS.github} label="GitHub"><GithubIcon /></SocialIcon>
                            <SocialIcon href={SOCIAL_LINKS.youtube} label="YouTube"><YoutubeIcon /></SocialIcon>
                            <SocialIcon href={SOCIAL_LINKS.instagram} label="Instagram"><InstagramIcon /></SocialIcon>
                        </div>
                    </div>

                    {/* Right Form */}
                    <div className="lg:col-span-7 w-full">
                        <form className="space-y-6 bg-[#171A21] border border-white/10 rounded-2xl p-6 sm:p-10 shadow-xl shadow-black/20" onSubmit={sendMessage}>
                            <div className="pb-4 border-b border-white/[0.08]">
                                <h3 className="text-lg font-semibold text-[#F4F1EA]">Send a Message</h3>
                                <p className="text-xs text-zinc-400 mt-1">I usually respond within 24 hours.</p>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-5">
                                <div>
                                    <label htmlFor="fullname" className="block text-xs font-medium text-zinc-300 mb-2">
                                        Full Name
                                    </label>
                                    <input
                                        id="fullname"
                                        value={name}
                                        onChange={(e) => setname(e.target.value)}
                                        type="text"
                                        className="w-full bg-[#111317] border border-white/10 rounded-lg px-4 py-3 text-[#F4F1EA] text-sm placeholder:text-zinc-500 focus:outline-none focus:border-[#93B4D4] focus:ring-1 focus:ring-[#93B4D4]/30 transition-all"
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-xs font-medium text-zinc-300 mb-2">
                                        E-mail
                                    </label>
                                    <input
                                        id="email"
                                        value={email}
                                        onChange={(e) => setemail(e.target.value)}
                                        type="email"
                                        className="w-full bg-[#111317] border border-white/10 rounded-lg px-4 py-3 text-[#F4F1EA] text-sm placeholder:text-zinc-500 focus:outline-none focus:border-[#93B4D4] focus:ring-1 focus:ring-[#93B4D4]/30 transition-all"
                                        placeholder="johndoe@mail.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-xs font-medium text-zinc-300 mb-2">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    value={msg}
                                    onChange={(e) => setmessage(e.target.value)}
                                    className="w-full bg-[#111317] border border-white/10 rounded-lg px-4 py-3 text-[#F4F1EA] text-sm placeholder:text-zinc-500 focus:outline-none focus:border-[#93B4D4] focus:ring-1 focus:ring-[#93B4D4]/30 transition-all min-h-[140px] resize-none"
                                    placeholder="Let's build something great..."
                                    required
                                />
                            </div>

                            <div className="pt-1">
                                <button
                                    disabled={loading || sent}
                                    type="submit"
                                    className="w-full py-3.5 bg-[#93B4D4] hover:bg-[#A6C4E0] disabled:opacity-60 text-[#111317] font-semibold rounded-lg inline-flex items-center justify-center gap-2.5 transition-all active:scale-[0.99] text-sm"
                                >
                                    <span>{loading ? 'Sending...' : sent ? 'Message Sent!' : 'Send Message'}</span>
                                    <Send size={15} />
                                </button>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
