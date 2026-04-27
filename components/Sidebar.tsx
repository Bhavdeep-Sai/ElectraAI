"use client";

import Image from "next/image";

interface SidebarProps {
  onTopicClick?: (topic: string) => void;
}

export default function Sidebar({ onTopicClick }: SidebarProps) {
  return (
    <div className="flex h-full w-full flex-col bg-slate-950 text-slate-300">
      {/* Brand & Logo */}
      <div className="flex h-16 items-center px-6 border-b border-white/10">
        <Image 
          src="/logo.png" 
          alt="Electra Ai Logo" 
          width={32} 
          height={32} 
          className="mr-3 rounded-full bg-white object-contain"
        />
        <span className="text-xl font-bold tracking-tight text-white flex items-center">
          Electra<span className="text-indigo-400 ml-1">Ai</span>
        </span>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col p-6 overflow-y-auto">
        
        {/* AI Chat Assistant Button */}
        <div 
          onClick={() => onTopicClick?.("chat")}
          className="flex items-center gap-3 rounded-xl bg-indigo-500/10 px-4 py-3.5 text-sm text-indigo-400 hover:bg-indigo-500/20 transition-colors cursor-pointer font-semibold border border-indigo-500/20 mb-8 shadow-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          AI Chat Assistant
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">
            Topics
          </h3>
          <ul className="space-y-2">
            <li 
              onClick={() => onTopicClick?.("Voter Registration")}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-900 transition-colors cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              Voter Registration
            </li>
            <li 
              onClick={() => onTopicClick?.("EVM & VVPAT")}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-900 transition-colors cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500"></span>
              EVM & VVPAT
            </li>
            <li 
              onClick={() => onTopicClick?.("NOTA Rules")}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-900 transition-colors cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
              NOTA Rules
            </li>
            <li 
              onClick={() => onTopicClick?.("Eligibility")}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-900 transition-colors cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-purple-500"></span>
              Eligibility
            </li>
            <li 
              onClick={() => onTopicClick?.("guide")}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-900 transition-colors cursor-pointer mt-4 border border-indigo-500/20 bg-indigo-500/5 font-medium text-indigo-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              Personal Voting Guide
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Info */}
      <div className="p-6 border-t border-white/10 text-xs text-slate-500 leading-relaxed">
        <p>AI can make mistakes. Verify important information with the Election Commission of India.</p>
      </div>
    </div>
  );
}
