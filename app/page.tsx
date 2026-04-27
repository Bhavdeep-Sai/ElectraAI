"use client";

import Header from "@/components/Header";
import ChatInterface from "@/components/ChatInterface";
import Sidebar from "@/components/Sidebar";
import TopicSection from "@/components/TopicSection";
import PersonalVotingGuide from "@/components/PersonalVotingGuide";
import { useState } from "react";

export default function Home() {
  const [activeView, setActiveView] = useState<"chat" | string>("chat");
  const [isVerifiedMode, setIsVerifiedMode] = useState(false);
  const [chatKey, setChatKey] = useState(0);

  const handleTopicClick = (topic: string) => {
    setActiveView(topic);
  };

  const handleResetChat = () => {
    setChatKey(prev => prev + 1);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-white">
      {/* Left Sidebar (20% width on large screens, hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/5 lg:min-w-[280px]">
        <Sidebar onTopicClick={handleTopicClick} />
      </div>

      {/* Right Content (80%) */}
      <main className="flex flex-1 flex-col relative w-full h-full">
        <Header 
          isVerifiedMode={isVerifiedMode} 
          setIsVerifiedMode={setIsVerifiedMode} 
          activeView={activeView} 
          onResetChat={handleResetChat}
        />
        <div className="flex-1 w-full flex flex-col overflow-hidden">
          {activeView === "chat" ? (
            <ChatInterface key={chatKey} isVerifiedMode={isVerifiedMode} />
          ) : activeView === "guide" ? (
            <PersonalVotingGuide />
          ) : (
            <TopicSection topic={activeView} />
          )}
        </div>
      </main>
    </div>
  );
}
