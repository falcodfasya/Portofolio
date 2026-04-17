"use client";

import { useRef, useState, useEffect } from "react";
import { sendMessage, getChatMessages } from "@/actions/message.actions";
import { Send, User, ShieldCheck } from "lucide-react";
import { AnimateIn } from "./AnimateIn";
import { motion } from "framer-motion";

function generateVisitorId() {
  if (typeof window !== "undefined") {
    let vid = localStorage.getItem("pf_visitor_id");
    if (!vid) {
      vid = "vis_" + Math.random().toString(36).substring(2, 10);
      localStorage.setItem("pf_visitor_id", vid);
    }
    return vid;
  }
  return "vis_ssr";
}

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [visitorId, setVisitorId] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Track inputs for the first message context
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inputMsg, setInputMsg] = useState("");

  const fetchMessages = async (vid: string) => {
    const data = await getChatMessages(vid);
    setMessages(data);
  };

  useEffect(() => {
    const vid = generateVisitorId();
    setVisitorId(vid);
    fetchMessages(vid);

    const interval = setInterval(() => {
      fetchMessages(vid);
    }, 3000); // Poll every 3 seconds for simplicity

    return () => clearInterval(interval);
  }, []);
  
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    setLoading(true);
    
    const formData = new FormData();
    formData.append("sessionId", visitorId);
    formData.append("message", inputMsg);
    formData.append("isAdmin", "false");
    
    // Send name/email if first time
    if (messages.length === 0) {
      formData.append("name", name);
      formData.append("email", email);
    }

    await sendMessage(formData);
    setInputMsg("");
    setLoading(false);
    fetchMessages(visitorId);
  };

  const hasStartedChat = messages.length > 0;

  return (
    <AnimateIn delay={0.3} className="glass-panel rounded-2xl w-full max-w-2xl mx-auto flex flex-col h-[600px] overflow-hidden border border-brand/20 shadow-[0_0_40px_rgba(0,255,159,0.05)]">
      
      {/* Chat Header */}
      <div className="bg-dark-panel p-4 border-b border-dark-border flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand/20 flexitems-center justify-center border border-brand/50 relative">
            <ShieldCheck className="w-5 h-5 text-brand m-auto mt-2" />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-brand rounded-full border-2 border-dark-panel"></div>
          </div>
          <div>
            <h3 className="text-white font-bold">Admin Support</h3>
            <p className="text-xs text-brand glow-text">Online - Typically replies instantly</p>
          </div>
        </div>
      </div>

      {/* Chat Messages / Empty State */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-dark-base/40">
        {!hasStartedChat ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
            <div className="w-16 h-16 bg-dark-panel rounded-full flex items-center justify-center mb-2 border border-dark-border">
              <Send className="w-6 h-6 text-gray-500" />
            </div>
            <h4 className="text-lg font-bold text-white">Start a Conversation</h4>
            <p className="text-gray-400 text-sm max-w-sm">Enter your details below to drop me a message. I'm usually available to chat right away!</p>
          </div>
        ) : (
          messages.map((msg, i) => {
            const isAdmin = msg.isAdmin;
            return (
              <div key={i} className={`flex w-full ${isAdmin ? 'justify-start' : 'justify-end'}`}>
                 <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${isAdmin ? 'bg-dark-panel border border-dark-border text-gray-200 rounded-tl-sm' : 'bg-brand text-dark-base border border-brand-hover rounded-tr-sm font-medium'}`}>
                    <p className="whitespace-pre-wrap text-sm">{msg.message}</p>
                    <span className={`text-[10px] block mt-1 ${isAdmin ? 'text-gray-500' : 'text-dark-panel opacity-70'}`}>
                      {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                 </div>
              </div>
            )
          })
        )}
      </div>

      {/* Chat Input */}
      <div className="p-4 bg-dark-panel border-t border-dark-border shrink-0">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          
          {!hasStartedChat && (
            <div className="grid grid-cols-2 gap-3 mb-2">
              <input 
                type="text" 
                placeholder="Your Name" 
                required 
                value={name}
                onChange={e => setName(e.target.value)}
                className="bg-dark-base border border-dark-border text-sm rounded-lg px-3 py-2 text-white focus:border-brand w-full outline-none"
              />
              <input 
                type="email" 
                placeholder="Your Email" 
                required 
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="bg-dark-base border border-dark-border text-sm rounded-lg px-3 py-2 text-white focus:border-brand w-full outline-none"
              />
            </div>
          )}
          
          <div className="relative flex items-center">
            <textarea
              value={inputMsg}
              onChange={e => setInputMsg(e.target.value)}
              placeholder="Type your message here..."
              required
              rows={1}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e as any);
                }
              }}
              className="w-full bg-dark-base border border-dark-border rounded-xl pl-4 pr-12 py-3 text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-colors resize-none max-h-32"
            />
            <button 
              type="submit"
              disabled={loading || !inputMsg.trim()}
              className="absolute right-2 p-2 bg-brand text-dark-base rounded-lg hover:bg-brand-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
      
    </AnimateIn>
  );
}
