'use client';

import { useState, useRef, useEffect, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader2, type LucideIcon } from 'lucide-react';
import PageHeader from '@/components/page-header';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatInterfaceProps {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  apiEndpoint: string;
  placeholder: string;
  suggestions: string[];
  accentColor?: string;
}

export default function ChatInterface({
  title,
  subtitle,
  icon: Icon,
  apiEndpoint,
  placeholder,
  suggestions,
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: ChatMessage = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch(apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed');
      const aiMsg: ChatMessage = { role: 'assistant', content: data.reply };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : 'Something went wrong';
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: `Sorry, I couldn't respond right now. ${errMsg}` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen w-full px-6 pb-8">
      <PageHeader title={title} subtitle={subtitle} icon={Icon} />

      <div className="mx-auto max-w-3xl">
        {/* Chat container */}
        <div className="glass-card flex h-[60vh] flex-col rounded-2xl overflow-hidden">
          {/* Messages */}
          <div
            ref={scrollRef}
            className="chat-scroll flex-1 overflow-y-auto p-6 space-y-4"
          >
            {messages.length === 0 && (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#A8977A]/20 bg-[#A8977A]/5">
                  <Icon className="h-7 w-7 text-[#A8977A]" />
                </div>
                <p className="text-sm text-[#A8977A]/60">
                  Start a conversation or try one of the suggestions below
                </p>
              </div>
            )}

            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#A8977A] text-[#161711] rounded-br-sm'
                        : 'bg-[#45362C]/40 text-white rounded-bl-sm border border-[#45362C]/60'
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing indicator */}
            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="rounded-2xl rounded-bl-sm border border-[#45362C]/60 bg-[#45362C]/40 px-4 py-3">
                  <div className="flex items-center gap-1">
                    <span className="typing-dot" />
                    <span className="typing-dot" />
                    <span className="typing-dot" />
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-[#45362C]/40 p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={placeholder}
                disabled={loading}
                className="flex-1 rounded-full border border-[#45362C]/50 bg-[#161711]/60 px-5 py-3 text-sm text-white placeholder:text-[#A8977A]/30 focus:border-[#A8977A] focus:outline-none focus:ring-1 focus:ring-[#A8977A] transition-all"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#A8977A] text-[#161711] transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-40 disabled:hover:scale-100"
              >
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Send className="h-5 w-5" />
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Suggestions */}
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 flex flex-wrap gap-2"
          >
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="rounded-full border border-[#45362C]/50 bg-[#45362C]/20 px-4 py-2 text-xs font-medium text-[#A8977A] transition-all duration-300 hover:border-[#A8977A]/50 hover:bg-[#A8977A]/10 hover:text-white"
              >
                {s}
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </main>
  );
}
