"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Send, Bot, User, ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/data/site";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  cta?: { label: string; href: string };
}

const QUICK_PROMPTS = [
  "What services do you offer?",
  "What is your tech stack?",
  "How can we start a project?",
  "Give me the contact details",
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "m1",
    role: "user",
    text: "Can NEXORA build a custom web platform with AI automation?",
  },
  {
    id: "m2",
    role: "assistant",
    text: "Yes. NEXORA engineers custom web applications, enterprise software, Learning Management Systems, and Generative AI integrations tailored to your workflows.",
    cta: { label: "Explore Services", href: "/services" },
  },
];

function getNexoraReply(input: string): Omit<ChatMessage, "id" | "role"> {
  const q = input.toLowerCase();

  if (
    q.includes("contact") ||
    q.includes("phone") ||
    q.includes("number") ||
    q.includes("email") ||
    q.includes("mail") ||
    q.includes("address") ||
    q.includes("location") ||
    q.includes("call")
  ) {
    const { phone, email, location } = SITE_CONFIG.referenceContact;
    return {
      text: `You can reach us at Phone: ${phone} | Email: ${email} | Location: ${location}.`,
      cta: { label: "Open Contact Page", href: "/contact" },
    };
  }

  if (q.includes("stack") || q.includes("tech") || q.includes("next") || q.includes("python")) {
    return {
      text: "Our core stack includes React, Next.js, TypeScript, and Tailwind CSS on the frontend; Node.js, Express.js, and Python on the backend; MongoDB, PostgreSQL, and Supabase for data; plus Generative AI APIs and Docker.",
      cta: { label: "View Technologies", href: "/technologies" },
    };
  }

  if (q.includes("solution") || q.includes("lms") || q.includes("website") || q.includes("enterprise")) {
    return {
      text: "We deliver Business Websites, Web Applications, Learning Management Systems, Custom Enterprise Software, AI-Powered Applications, and Business Automation Systems.",
      cta: { label: "Browse Solutions", href: "/solutions" },
    };
  }

  if (q.includes("start") || q.includes("quote") || q.includes("contact") || q.includes("price") || q.includes("project")) {
    return {
      text: "Share your goals, required service, and estimated budget through our project enquiry form so we can discuss architecture and next steps.",
      cta: { label: "Start a Project", href: "/contact" },
    };
  }

  if (q.includes("team") || q.includes("founder") || q.includes("who")) {
    return {
      text: "NEXORA is led by Anesh Kumar (Founder & CEO), Tharun E (Co-Founder & CTO), and Shrujana G (Chief Academic Officer).",
      cta: { label: "Meet Leadership", href: "/team" },
    };
  }

  if (q.includes("service") || q.includes("event") || q.includes("hackathon") || q.includes("it")) {
    return {
      text: "NEXORA operates across four divisions: Software Development, IT Services, Events & Innovation (hackathons & technical workshops), and AI & Emerging Technologies.",
      cta: { label: "Explore Services", href: "/services" },
    };
  }

  return {
    text: "NEXORA transforms ideas into scalable websites, custom applications, IT solutions, and AI-powered systems. Ask about our services, solutions, technologies, or how to start a project.",
    cta: { label: "Get a Quote", href: "/contact" },
  };
}

export function HeroAssistantChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(3);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const userId = nextIdRef.current++;
    const botId = nextIdRef.current++;

    const userMsg: ChatMessage = {
      id: `u-${userId}`,
      role: "user",
      text: trimmed,
    };
    const reply = getNexoraReply(trimmed);
    const botMsg: ChatMessage = {
      id: `a-${botId}`,
      role: "assistant",
      text: reply.text,
      cta: reply.cta,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="flex flex-col h-[410px] sm:h-[430px] w-full rounded-3xl border border-[#dde3ed] bg-white shadow-[0_18px_40px_-20px_rgba(28,43,94,0.32)] overflow-hidden">
      {/* Chat Header */}
      <div className="flex items-center justify-between gap-2.5 px-4 sm:px-5 py-4 bg-[#111729] text-white border-b border-[#1e293b]">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#0062e3] to-[#6c3be8] flex items-center justify-center shrink-0">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold leading-tight truncate">Innovative</p>
            <p className="text-[11px] text-[#9ca5b8] flex items-center gap-1.5 mt-0.5 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span className="truncate">Interactive Project Guide</span>
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#93c5fd]">
          <Sparkles className="w-3 h-3 shrink-0" />
          <span>AI Ready</span>
        </span>
      </div>

      {/* Scrollable Conversation Body */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-3.5 bg-[#fbfcff]"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "flex items-start gap-2.5",
              msg.role === "user" ? "flex-row-reverse" : "flex-row"
            )}
          >
            <div
              className={cn(
                "h-7 w-7 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                msg.role === "user"
                  ? "bg-[#dfeafc] text-[#0062e3]"
                  : "bg-[#111729] text-white"
              )}
            >
              {msg.role === "user" ? (
                <User className="w-3.5 h-3.5" />
              ) : (
                <Bot className="w-3.5 h-3.5" />
              )}
            </div>

            <div
              className={cn(
                "max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed",
                msg.role === "user"
                  ? "bg-[#0062e3] text-white rounded-tr-sm"
                  : "bg-white border border-[#dde3ed] text-[#111729] rounded-tl-sm shadow-sm"
              )}
            >
              <p>{msg.text}</p>
              {msg.cta && (
                <Link
                  href={msg.cta.href}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0062e3] hover:text-[#6c3be8] transition-colors"
                >
                  <span>{msg.cta.label}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Prompts & Input Bar */}
      <div className="border-t border-[#dde3ed] bg-white px-4 py-3 space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => sendMessage(prompt)}
              className="rounded-full bg-[#eff3fa] hover:bg-[#dfeafc] border border-[#dde3ed] px-2.5 py-1 text-[11px] font-medium text-[#27324b] hover:text-[#0062e3] transition-colors cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about services, stack, or solutions..."
            aria-label="Ask Innovative"
            className="flex-1 h-10 rounded-full border border-[#d2d9e4] bg-[#fbfcff] px-4 text-xs sm:text-sm text-[#111729] placeholder:text-[#8690a3] focus:outline-none focus:border-[#0062e3]"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="h-10 w-10 rounded-full bg-gradient-to-r from-[#0062e3] to-[#6c3be8] text-white flex items-center justify-center shadow-sm hover:brightness-105 transition-all shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
