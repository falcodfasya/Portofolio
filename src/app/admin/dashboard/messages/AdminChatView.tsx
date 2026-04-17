"use client";

import { useState, useEffect, useRef } from "react";
import { getAdminChatSessions, getChatMessages, sendMessage, markMessageRead, deleteMessage } from "@/actions/message.actions";
import { MessageSquare, User, Clock, CheckCircle, Send, Search, Trash2 } from "lucide-react";

export function AdminChatView({ initialSessions }: { initialSessions: any[] }) {
  const [sessions, setSessions] = useState(initialSessions);
  const [activeSession, setActiveSession] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [inputMsg, setInputMsg] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const fetchSessions = async () => {
    const data = await getAdminChatSessions();
    setSessions(data);
  };

  const fetchMessages = async (vid: string) => {
    const data = await getChatMessages(vid);
    setMessages(data);
    
    // Mark unread as read if admin is viewing them
    for (const m of data) {
      if (!m.isAdmin && !m.read) {
        await markMessageRead(m.id);
      }
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      fetchSessions();
      if (activeSession) {
        fetchMessages(activeSession);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [activeSession]);

  useEffect(() => {
    if (activeSession) {
      fetchMessages(activeSession);
    }
  }, [activeSession]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim() || !activeSession) return;
    setLoading(true);
    
    const formData = new FormData();
    formData.append("sessionId", activeSession);
    formData.append("message", inputMsg);
    formData.append("isAdmin", "true");

    await sendMessage(formData);
    setInputMsg("");
    setLoading(false);
    fetchMessages(activeSession);
    fetchSessions(); // update latest message snippet
  };

  const handleDeleteSession = async (vid: string, e: any) => {
    e.stopPropagation();
    if (!confirm("Delete all messages in this session?")) return;
    
    // In a real app we'd delete grouped by sessionId, but our action only deletes by id.
    // For simplicity, we just delete the visual session messages. 
    const sessionMsgs = await getChatMessages(vid);
    for (const m of sessionMsgs) {
      await deleteMessage(m.id);
    }
    
    if (activeSession === vid) setActiveSession(null);
    fetchSessions();
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] rounded-xl overflow-hidden border border-dark-border">
      
      {/* Sidebar - Sessions */}
      <div className="w-1/3 bg-dark-panel border-r border-dark-border flex flex-col">
        <div className="p-4 border-b border-dark-border flex items-center gap-3">
          <MessageSquare className="text-brand w-6 h-6" />
          <h2 className="font-bold text-lg">Active Sessions</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {sessions.map((session) => (
             <div 
               key={session.sessionId}
               onClick={() => setActiveSession(session.sessionId)}
               className={`p-4 border-b border-dark-border cursor-pointer transition-colors hover:bg-white/5 ${activeSession === session.sessionId ? 'bg-white/10' : ''}`}
             >
               <div className="flex justify-between items-start mb-1">
                 <h4 className="font-bold text-white flex items-center gap-2">
                   {session.name}
                   {session.unreadCount > 0 && (
                     <span className="bg-brand text-dark-base text-[10px] font-bold px-2 py-0.5 rounded-full">
                       {session.unreadCount} NEW
                     </span>
                   )}
                 </h4>
                 <button onClick={(e) => handleDeleteSession(session.sessionId, e)} className="text-gray-500 hover:text-red-500">
                    <Trash2 className="w-4 h-4" />
                 </button>
               </div>
               <p className="text-xs text-gray-400 mb-2 truncate">{session.email}</p>
               <p className="text-sm text-gray-300 truncate">{session.lastMessage}</p>
             </div>
          ))}
          {sessions.length === 0 && (
            <div className="text-center p-8 text-gray-500 text-sm">
              No active chat sessions.
            </div>
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-dark-base/50">
        {!activeSession ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
            <MessageSquare className="w-16 h-16 mb-4 opacity-50" />
            <p>Select a session to view conversation</p>
          </div>
        ) : (
          <>
            <div className="p-4 bg-dark-panel border-b border-dark-border flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand/20 flex items-center justify-center">
                <User className="text-brand w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold">{sessions.find(s => s.sessionId === activeSession)?.name}</h3>
                <p className="text-xs text-gray-400">{sessions.find(s => s.sessionId === activeSession)?.email || 'Anonymous Session'}</p>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg, i) => {
                const isAdmin = msg.isAdmin;
                return (
                  <div key={i} className={`flex w-full ${isAdmin ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] rounded-2xl px-4 py-3 ${isAdmin ? 'bg-brand text-dark-base border border-brand-hover rounded-tr-sm font-medium' : 'bg-dark-panel border border-dark-border text-gray-200 rounded-tl-sm'}`}>
                      <p className="whitespace-pre-wrap text-sm">{msg.message}</p>
                      <div className={`text-[10px] mt-1 flex justify-end gap-1 ${isAdmin ? 'text-dark-panel opacity-70' : 'text-gray-500'}`}>
                        {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Input Form */}
            <div className="p-4 bg-dark-panel border-t border-dark-border">
              <form onSubmit={handleSend} className="relative flex items-center">
                <textarea
                  value={inputMsg}
                  onChange={e => setInputMsg(e.target.value)}
                  placeholder="Type a reply to visitor..."
                  required
                  rows={2}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend(e as any);
                    }
                  }}
                  className="w-full bg-dark-base border border-dark-border rounded-xl pl-4 pr-16 py-3 text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-colors resize-none"
                />
                <button 
                  type="submit"
                  disabled={loading || !inputMsg.trim()}
                  className="absolute right-3 p-3 bg-brand text-dark-base rounded-lg hover:bg-brand-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </>
        )}
      </div>

    </div>
  );
}
