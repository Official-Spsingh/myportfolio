
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { RESUME_DATA, PROJECTS, RESUME } from './constants';
import { ChatMessage } from './types';
import { Send, X, MessageSquare, Bot, Sparkles, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AIChat: React.FC<{ isHidden?: boolean }> = ({ isHidden = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [userApiKey, setUserApiKey] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: "Hi! I'm Shubham's virtual assistant. Ask me anything about his professional experience, skills, or projects!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const quickActions = [
    "What's his tech stack?",
    "Show his key projects",
    "How to contact him?",
    "Download Resume"
  ];

  const getLocalResponse = (action: string): string => {
    switch (action) {
      case "What's his tech stack?":
        return `Shubham is a MERN Stack specialist! 🚀\n\n• **Frontend**: ${RESUME_DATA.skills.programming.highVolume.join(', ')}\n• **Backend**: ${RESUME_DATA.skills.programming.standardVolume.slice(0, 3).join(', ')}\n• **Architecture**: Micro-frontends, Scalable Systems\n• **Cloud**: ${RESUME_DATA.skills.tools.slice(-3).join(', ')}`;
      case "Show his key projects":
        return `Here are some of Shubham's standout projects:\n\n${PROJECTS.map(p => `• **${p.title}**: ${p.description.substring(0, 80)}...`).join('\n')}\n\nYou can find more details in the Projects section!`;
      case "How to contact him?":
        return `You can reach Shubham directly at:\n\n📧 **Email**: ${RESUME_DATA.contact.email}\n📱 **Phone**: ${RESUME_DATA.contact.phone}\n📍 **Location**: Bhopal, India\n\nHe usually responds within 24 hours!`;
      default:
        return "";
    }
  };

  const handleSend = async (customMessage?: string) => {
    const userMessage = (customMessage || input).trim();
    if (!userMessage || isLoading) return;

    if (!customMessage) setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);

    // Check for Local Quick Actions
    if (quickActions.includes(userMessage)) {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 600)); // Minimal aesthetic delay

      if (userMessage === "Download Resume") {
        const link = document.createElement('a');
        link.href = RESUME;
        link.download = `Shubham_Pratap_Singh_Resume.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setMessages(prev => [...prev, {
          role: 'assistant',
          content: "Done! 📄 Your download should have started. I've sent you the latest version of Shubham's resume. Anything else you'd like to know?"
        }]);
        setIsLoading(false);
        return;
      }

      const localResponse = getLocalResponse(userMessage);
      if (localResponse) {
        setMessages(prev => [...prev, { role: 'assistant', content: localResponse }]);
        setIsLoading(false);
        return;
      }
    }

    // Check if input looks like a Gemini API key (heuristic)
    if (userMessage.startsWith('AIzaSy') && userMessage.length > 30) {
      setUserApiKey(userMessage);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "🔑 OOOOHHHH YESSSSS! that’s the good stuff. Fresh API key detected! My circuits are stretching, my neurons are doing push-ups, and I’m back from my unexpected beach vacation. 🌴⚡ Thanks for the premium brain fuel! Now then… what brilliant mission are we tackling for Shubham today? I’m fully powered and dramatically ready. 🚀😌"
      }]);
      return;
    }

    setIsLoading(true);

    try {
      // Simulate organic typing thinking time
      await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1000));

      const apiKey = userApiKey || (import.meta as any).env.VITE_GEMINI_API_KEY || "";

      if (!apiKey) {
        throw new Error('NO_KEY');
      }

      // @ts-ignore - The @google/genai SDK initialization
      const client = new GoogleGenAI({ apiKey });

      // @ts-ignore - The @google/genai generateContent pattern
      const response = await client.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: [{ role: 'user', parts: [{ text: userMessage }] }],
        config: {
          systemInstruction: `You are a professional AI recruiter assistant for Shubham Pratap Singh.
            Shubham is a Full Stack Engineer and Technical Lead.
            Here is his resume data: ${JSON.stringify(RESUME_DATA)}
            Answer questions specifically about his career, projects, and skills based on this data.
            Keep answers professional, concise, and helpful.
            If you don't know the answer, politely suggest they contact him directly at ${RESUME_DATA.contact.email}.
            Current Year is 2026.`,
        },
      });

      const assistantContent = response.text || "I'm sorry, I couldn't process that. Please try again.";

      setMessages(prev => [...prev, { role: 'assistant', content: assistantContent }]);
    } catch (error: any) {
      console.error('Chat error details:', error);

      const errorMsg = error.message?.toLowerCase() || '';
      const isKeyError = error.message === 'NO_KEY' ||
        error.status === 401 ||
        errorMsg.includes('api key') ||
        errorMsg.includes('unauthorized') ||
        errorMsg.includes('invalid api key') ||
        error.status === 403;

      const isQuotaError = error.status === 429 || errorMsg.includes('quota') || errorMsg.includes('rate limit');

      if (isKeyError) {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: "Yikes! 🚨 I’m officially out of brain juice. My API key has either vanished… or it’s chilling on a beach somewhere. 🏖️🌴 If you’ve got a spare Gemini key lying around, feel free to share it. I promise to use it only for this session and keep things strictly professional, no beach trips this time. Help a struggling AI out? 🥺✨"
        }]);
      } else if (isQuotaError) {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: "Whoa there! 🛑 I've been talking so much I've hit my limit! (Quota Exceeded). \n\nIt seems I’ve used up my available 'thoughts' for the moment. Give me a little breather or try using a different API key if you have one! 💨😴"
        }]);
      } else {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: `Oops! I'm having a bit of a brain freeze. 🧠❄️ \n\n(Technical glitch: ${error.message || 'Unknown Error'}) \n\nFeel free to reach out to Shubham directly via email while I defrost!`
        }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[100] flex-col items-end ${isHidden ? 'hidden' : 'flex'}`}>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Mobile Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-[2px] sm:hidden z-0"
            />

            {/* Bottom Drawer on Mobile / Floating Card on Desktop */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-0 bottom-0 h-[82dvh] max-h-[640px] rounded-t-2xl border-t border-x border-white/15 sm:relative sm:inset-auto sm:mb-4 sm:w-[400px] sm:h-[500px] sm:max-h-none sm:rounded-2xl sm:border bg-[#111317] shadow-2xl flex flex-col overflow-hidden z-10"
            >
              {/* Mobile Drawer Handle */}
              <div className="sm:hidden flex justify-center pt-2.5 pb-1 bg-[#171A21]">
                <div className="w-10 h-1 rounded-full bg-white/20" />
              </div>

              {/* Header */}
              <div className="p-4 pt-2 sm:pt-4 border-b border-white/10 bg-[#171A21] flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-lg bg-[#93B4D4] text-[#111317] flex items-center justify-center font-bold text-xs">SP</div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#F4F1EA]">SPSingh&apos;s AI Twin</h3>
                    <p className="text-xs text-[#93B4D4] font-medium">Powered by Gemini</p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-white transition-colors p-1" aria-label="Close Chat">
                  <X size={18} />
                </button>
              </div>

              {/* Messages */}
              <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] px-4 py-2.5 rounded-xl text-sm leading-relaxed break-words whitespace-pre-wrap ${m.role === 'user' ? 'bg-[#93B4D4] text-[#111317] font-medium rounded-br-none' : 'bg-[#1B1F27] text-zinc-100 rounded-bl-none border border-white/15'}`}>
                      {m.content}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-[#1B1F27] border border-white/15 px-4 py-2.5 rounded-xl rounded-bl-none">
                      <div className="flex space-x-1">
                        <div className="w-1.5 h-1.5 bg-[#93B4D4] rounded-full animate-bounce" />
                        <div className="w-1.5 h-1.5 bg-[#93B4D4] rounded-full animate-bounce [animation-delay:0.2s]" />
                        <div className="w-1.5 h-1.5 bg-[#93B4D4] rounded-full animate-bounce [animation-delay:0.4s]" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              {!isLoading && (
                <div className="px-4 pb-2.5 pt-2 flex flex-wrap gap-2">
                  {quickActions.map(action => (
                    <button
                      key={action}
                      onClick={() => handleSend(action)}
                      className="px-3 py-1.5 bg-[#1B1F27] border border-white/15 rounded-lg text-xs font-medium text-zinc-200 hover:text-white hover:border-[#93B4D4]/60 transition-all active:scale-95"
                    >
                      {action}
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div className="p-4 pb-6 sm:pb-4 border-t border-white/10 bg-[#14171D]">
                <div className="relative">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask about Shubham's experience..."
                    className="w-full bg-[#1B1F27] border border-white/15 rounded-lg px-4 py-2.5 pr-12 text-sm text-[#F4F1EA] placeholder:text-zinc-400 focus:outline-none focus:border-[#93B4D4] transition-colors"
                  />
                  <button
                    onClick={() => handleSend()}
                    disabled={isLoading}
                    aria-label="Send Message"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#93B4D4] hover:text-white disabled:opacity-50 group"
                  >
                    <Send size={16} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
        className={`p-3.5 rounded-full items-center justify-center shadow-xl border transition-all transform hover:scale-105 active:scale-95 z-10 ${isOpen ? 'hidden sm:flex bg-[#171A21] border-white/15 text-zinc-300' : 'flex bg-[#F4F1EA] border-white/20 text-[#111317]'}`}
      >
        {isOpen ? (
          <X size={22} />
        ) : (
          <div className="relative">
            <Bot size={24} />
            <Sparkles size={12} className="absolute -top-1 -right-1 text-[#111317]" />
          </div>
        )}
      </button>
    </div>
  );
};

export default AIChat;
