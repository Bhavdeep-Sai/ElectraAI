"use client";

import Image from "next/image";

import { useState, useRef, useEffect } from "react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import QuickActions from "./QuickActions";
import { Loader2 } from "lucide-react";
import { getVerifiedResponse } from "../lib/electionData";

interface Message {
  role: "user" | "model";
  content: string;
  timestamp?: Date;
  isVerified?: boolean;
}

interface ChatInterfaceProps {
  initialQuery?: string | null;
  onInitialQueryHandled?: () => void;
  isVerifiedMode?: boolean;
}

export default function ChatInterface({ initialQuery, onInitialQueryHandled, isVerifiedMode = false }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const prevIsVerifiedMode = useRef(isVerifiedMode);

  useEffect(() => {
    if (prevIsVerifiedMode.current !== isVerifiedMode) {
      setMessages([]);
      setError(null);
      prevIsVerifiedMode.current = isVerifiedMode;
    }

    const handleResetChat = () => {
      setMessages([]);
      setError(null);
    };

    window.addEventListener('reset-chat', handleResetChat);
    return () => window.removeEventListener('reset-chat', handleResetChat);
  }, [isVerifiedMode]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    if (initialQuery && !isLoading) {
      handleSendMessage(initialQuery);
      onInitialQueryHandled?.();
    }
  }, [initialQuery]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const newMessages: Message[] = [...messages, { role: "user", content, timestamp: new Date() }];
    setMessages(newMessages);
    setIsLoading(true);
    setError(null);

    if (isVerifiedMode) {
      setTimeout(() => {
        const responseText = getVerifiedResponse(content);
        setMessages((prev) => [...prev, { role: "model", content: responseText || "", timestamp: new Date(), isVerified: true }]);
        setIsLoading(false);
      }, 600);
      return;
    }

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: newMessages }),
      });

      let data;
      try {
        data = await response.json();
      } catch (e) {
        throw new Error("Failed to parse response from server.");
      }

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch response from server.");
      }
      
      if (data.error) {
        throw new Error(data.error);
      }

      setMessages((prev) => [...prev, { role: "model", content: data.text, timestamp: new Date() }]);
    } catch (err: any) {
      console.error("Chat error:", err);
      setError(err.message || "Sorry, I encountered an error while processing your request. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`flex flex-1 flex-col h-full w-full mx-auto overflow-hidden relative transition-colors duration-300 ${isVerifiedMode ? "bg-emerald-50/20" : "bg-white"}`}>
      {messages.length === 0 ? (
        <div className={`flex-1 flex flex-col items-center justify-center p-8 text-center ${isVerifiedMode ? "bg-gradient-to-b from-green-50/50 to-green-100/30" : "bg-gradient-to-b from-white to-slate-50/50"}`}>
          <div className="mb-8 relative flex h-24 w-24 items-center justify-center">
             <Image 
               src="/logo.png" 
               alt="Electra Ai Logo" 
               width={96} 
               height={96} 
               className="object-contain drop-shadow-xl"
             />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4 flex flex-col items-center gap-4">
            <div>Electra<span className="text-indigo-600">Ai</span></div>
            {isVerifiedMode && (
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 text-sm font-bold text-emerald-800 bg-emerald-100/80 rounded-full border border-emerald-200/50 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
                Verified Mode Active
              </span>
            )}
          </h2>
          <p className={`text-lg max-w-xl mx-auto mb-10 leading-relaxed ${isVerifiedMode ? "text-emerald-700/80" : "text-slate-500"}`}>
            {isVerifiedMode 
              ? "Responses are now strictly limited to pre-approved, static facts sourced from official guidelines. No AI generation, just the exact facts."
              : "Your intelligent, conversational guide to voting, registration, and the democratic process in India. Ask me anything to get started."}
          </p>
          <QuickActions onSelectAction={handleSendMessage} disabled={isLoading} isVerifiedMode={isVerifiedMode} />
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto w-full">
          <div className="max-w-4xl mx-auto w-full pb-4">
            {messages.map((message, index) => (
              <ChatMessage key={index} role={message.role} content={message.content} timestamp={message.timestamp} isVerified={message.isVerified} />
            ))}
            {isLoading && (
              <div className="flex w-full p-4 sm:px-6 sm:py-4 justify-start">
                <div className="flex gap-3 max-w-[90%] sm:max-w-[80%] flex-row">
                  <div className="flex-shrink-0 mt-1">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white shadow-sm">
                      <Loader2 size={16} className="animate-spin" />
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-2xl px-5 py-4 bg-slate-50 border border-slate-200 shadow-sm flex items-center rounded-tl-sm">
                    <div className="flex gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0ms" }}></span>
                      <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "150ms" }}></span>
                      <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "300ms" }}></span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {error && (
              <div className="p-4 mx-4 my-4 rounded-xl bg-red-50 text-red-600 text-sm border border-red-100 text-center">
                {error}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>
      )}
      
      <div className="mt-auto w-full">
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
}
