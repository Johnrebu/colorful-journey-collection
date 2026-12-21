import React, { useState, Suspense, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { askPortfolio, questionSchema } from "@/lib/chat/portfolioAi";
import { useIsMobile } from "@/hooks/use-mobile";
import AgentDock from "./AgentDock";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  isAi?: boolean;
}

const getContextualPrompts = async (pathname: string): Promise<string[]> => {
  if (pathname === "/projects") return ["Tell me about Lead Hub CRM", "Which projects use React?", "Share Johnson’s live project links"];
  if (pathname === "/resume" || pathname === "/bio") return ["Summarize Johnson’s experience", "How did Johnson move from teaching to IT?", "What is Johnson’s education?"];
  return ["What are Johnson’s main skills?", "Tell me about Johnson’s experience", "Which projects has Johnson built?", "How can I contact Johnson?"];
};

const ChatContent = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi! I’m Johnson’s AI portfolio assistant. Ask me about his experience, skills, education, or projects. My answers use his public portfolio, and I’ll tell you when information isn’t available.",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [contextualPrompts, setContextualPrompts] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [failedQuestion, setFailedQuestion] = useState("");
  const sendingRef = useRef(false);
  const location = useLocation();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    getContextualPrompts(location.pathname).then(setContextualPrompts);
  }, [location.pathname]);

  const handleSendMessage = async (text?: string) => {
    if (sendingRef.current) return;
    const parsed = questionSchema.safeParse(text || inputValue);
    if (!parsed.success) { setError(parsed.error.issues[0].message); return; }
    const question = parsed.data;
    sendingRef.current = true;
    setError(""); setFailedQuestion(""); setIsTyping(true); setInputValue("");
    const id = crypto.randomUUID();
    const history = messages.filter(m => m.id !== "1" && m.text.trim()).map(m => ({ role: m.isBot ? "assistant" as const : "user" as const, content: m.text }));
    setMessages(prev => [...prev, {id: crypto.randomUUID(), text: question, isBot: false, timestamp: new Date()}, {id, text: "", isBot: true, isAi: true, timestamp: new Date()}]);
    try {
      await askPortfolio([...history, {role:"user",content:question}], delta => {
        setMessages(prev => prev.map(m => m.id === id ? {...m,text:m.text + delta} : m));
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "The assistant is unavailable. Please try again later.");
      setFailedQuestion(question);
      setMessages(prev => prev.filter(m => m.id !== id || m.text.length > 0));
    } finally { sendingRef.current = false; setIsTyping(false); }
  };

  const quickQuestionsRef = useRef<HTMLDivElement>(null);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftPos, setScrollLeftPos] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const handleWheel = (e: React.WheelEvent) => {
    if (quickQuestionsRef.current && e.deltaY !== 0) {
      quickQuestionsRef.current.scrollLeft += e.deltaY;
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!quickQuestionsRef.current) return;
    setIsMouseDown(true);
    setIsDragging(false);
    setStartX(e.pageX - quickQuestionsRef.current.offsetLeft);
    setScrollLeftPos(quickQuestionsRef.current.scrollLeft);
  };

  const handleMouseUpOrLeave = () => {
    setIsMouseDown(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown || !quickQuestionsRef.current) return;
    const x = e.pageX - quickQuestionsRef.current.offsetLeft;
    if (Math.abs(x - startX) > 5) {
      setIsDragging(true);
    }
    const walk = (x - startX) * 1.5;
    quickQuestionsRef.current.scrollLeft = scrollLeftPos - walk;
  };

  return (
    <div className="flex flex-1 flex-col min-h-0 overflow-hidden">
      {/* Quick Questions Header */}
      <div className="border-b border-slate-200 p-3 dark:border-zinc-700 flex-shrink-0 bg-slate-50/50 dark:bg-zinc-900/50">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">Quick questions:</p>
          <span className="text-[10px] text-slate-400 dark:text-zinc-500 hidden sm:inline-block select-none">
            Scroll mouse wheel or drag
          </span>
        </div>
        <div
          ref={quickQuestionsRef}
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          onMouseMove={handleMouseMove}
          className={`flex overflow-x-auto gap-2 pb-1 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-pan-x select-none ${
            isMouseDown ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {contextualPrompts.map((prompt, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              disabled={isTyping}
              onClick={() => {
                if (!isDragging) {
                  handleSendMessage(prompt);
                }
              }}
              className="h-auto whitespace-nowrap rounded-full border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-700 hover:border-[#4285F4] hover:text-[#4285F4] dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-200 shrink-0"
            >
              {prompt}
            </Button>
          ))}
        </div>
      </div>

      {/* Messages List Area */}
      <div
        className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4 touch-pan-y [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300 dark:[&::-webkit-scrollbar-thumb]:bg-zinc-700"
        data-vaul-no-drag
      >
        <div className="space-y-4">
          {messages.filter(message => message.text).map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
            >
              <div
                className={`max-w-[85%] p-3 rounded-2xl ${
                  message.isBot
                    ? "border border-slate-200 bg-white text-slate-800 rounded-tl-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                    : "bg-gradient-to-r from-[#4285F4] via-[#EA4335] to-[#34A853] text-white rounded-tr-sm"
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{message.text}</p>
                {message.isAi && <nav aria-label="Portfolio sources" className="mt-3 flex flex-wrap gap-3 border-t border-border pt-2 text-xs"><Link className="underline" to="/resume">Experience & skills</Link><Link className="underline" to="/projects">Projects</Link><Link className="underline" to="/about">About Johnson</Link></nav>}
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="rounded-2xl rounded-tl-sm border border-slate-200 bg-white p-3 text-slate-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100">
                <div className="flex items-center space-x-1.5">
                  <Loader2 className="w-4 h-4 animate-spin text-[#4285F4]" />
                  <span className="text-sm font-medium" role="status">Answering from the portfolio…</span>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <p className="sr-only" aria-live="polite">{!isTyping && messages.some(m => m.isAi) ? "AI answer ready." : ""}</p>
      {error && <div className="px-4 py-3 text-sm text-destructive" role="alert"><p>{error}</p>{failedQuestion && <Button variant="outline" size="sm" className="mt-2" disabled={isTyping} onClick={() => handleSendMessage(failedQuestion)}>Try again</Button>}</div>}
      {/* Input Area with AgentDock */}
      <div className="p-3 border-t border-slate-200 dark:border-zinc-700 flex-shrink-0 bg-white dark:bg-zinc-950">
        <AgentDock
          agentName="Johnson's AI Agent"
          avatarSrc="/profile-photo.jpg"
          idleStatus="Ready to assist"
          workingStatus="Thinking..."
          isWorking={isTyping}
          onMessageSubmit={async (msg) => {
            await handleSendMessage(msg);
          }}

        />
        <p className="mt-2 text-center text-xs text-muted-foreground">AI-generated from public portfolio content. Please don’t share private information.</p>
      </div>
    </div>
  );
};

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();

  const trigger = (
    <motion.button
      className="fixed bottom-6 right-6 z-50 rounded-full bg-gradient-to-r from-[#4285F4] via-[#EA4335] to-[#34A853] p-4 text-white shadow-lg transition-shadow hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4285F4]"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      aria-label="Open chat"
    >
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div
            key="close"
            initial={{ rotate: 90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: -90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <X size={24} />
          </motion.div>
        ) : (
          <motion.div
            key="chat"
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <MessageCircle size={24} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );

  if (isMobile) {
    return (
      <Drawer open={isOpen} onOpenChange={setIsOpen}>
        <DrawerTrigger asChild>{trigger}</DrawerTrigger>
        <DrawerContent className="z-50 border-slate-200 bg-white/95 backdrop-blur-xl dark:border-zinc-700 dark:bg-zinc-950/95 h-[85dvh] max-h-[85dvh] flex flex-col p-0 rounded-t-2xl">
          <DrawerHeader className="border-b border-slate-200 pb-3 pt-2 px-4 dark:border-zinc-700 flex-shrink-0 text-left">
            <DrawerTitle className="flex items-center justify-between font-display text-slate-900 dark:text-white text-base">
              <span>Ask about Johnson</span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#4285F4]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#EA4335]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FBBC05]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#34A853]" />
              </span>
            </DrawerTitle>
          </DrawerHeader>
          <Suspense fallback={<div className="p-4 text-center">Loading chat...</div>}>
            <ChatContent />
          </Suspense>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent
        side="right"
        className="z-50 w-full sm:w-[450px] p-0 flex flex-col border-slate-200 bg-white/95 backdrop-blur-xl dark:border-zinc-700 dark:bg-zinc-950/95 h-full"
      >
        <SheetHeader className="border-b border-slate-200 p-4 dark:border-zinc-700 flex-shrink-0 text-left">
          <SheetTitle className="flex items-center justify-between font-display text-slate-900 dark:text-white text-base">
            <span>Ask about Johnson</span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#4285F4]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#EA4335]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FBBC05]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#34A853]" />
            </span>
          </SheetTitle>
        </SheetHeader>
        <Suspense fallback={<div className="p-4 text-center">Loading chat...</div>}>
          <ChatContent />
        </Suspense>
      </SheetContent>
    </Sheet>
  );
};

export default ChatWidget;

