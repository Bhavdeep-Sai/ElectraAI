import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { User, Bot, Info, FileText, BadgeCheck } from "lucide-react";

interface ChatMessageProps {
  role: "user" | "model";
  content: string;
  timestamp?: Date;
  isVerified?: boolean;
}

export default function ChatMessage({ role, content, timestamp, isVerified }: ChatMessageProps) {
  const isUser = role === "user";
  const formattedTime = timestamp ? new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';

  let structuredData: any = null;
  if (!isUser) {
    try {
      structuredData = JSON.parse(content);
      // Basic validation
      if (!structuredData.title && !structuredData.explanation && !structuredData.summary) {
        structuredData = null;
      }
    } catch (e) {
      structuredData = null;
    }
  }

  return (
    <div className={`flex w-full p-4 sm:px-6 sm:py-4 ${isUser ? "justify-end" : "justify-start"}`}>
      <div className={`flex flex-col gap-1 max-w-[90%] sm:max-w-[80%]`}>
        <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
        <div className="flex-shrink-0 mt-1">
          {isUser ? (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
              <User size={16} />
            </div>
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white shadow-sm">
              <Bot size={16} />
            </div>
          )}
        </div>
        <div
          className={`overflow-hidden rounded-2xl px-5 py-3.5 mt-5 text-sm sm:text-base ${
            isUser
              ? "bg-indigo-600 text-white rounded-tr-sm shadow-sm"
              : "bg-slate-50 text-slate-800 rounded-tl-sm border border-slate-200 shadow-sm"
          }`}
        >
          {isUser ? (
            <div className="whitespace-pre-wrap">{content}</div>
          ) : (
            <div className="flex flex-col gap-3">
              {isVerified && (
                <div className="flex items-center gap-1.5 self-start px-2.5 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold mb-2 shadow-sm border border-green-200">
                  <BadgeCheck size={14} />
                  Verified Information
                </div>
              )}
              {structuredData ? (
            <div className="flex flex-col gap-5">
              {structuredData.title && (
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 border-b border-slate-200 pb-2 flex items-center gap-2">
                  <FileText className="text-indigo-600" size={20} />
                  {structuredData.title}
                </h3>
              )}
              
              {structuredData.explanation && structuredData.explanation.length > 0 && (
                <div className="prose prose-slate prose-sm sm:prose-base max-w-none flex flex-col gap-2 prose-p:my-0 prose-ol:my-0 prose-li:my-0">
                  {structuredData.explanation.map((step: string, i: number) => (
                    <div key={i} className="text-slate-700 leading-relaxed">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{step}</ReactMarkdown>
                    </div>
                  ))}
                </div>
              )}

              {structuredData.notes && structuredData.notes.length > 0 && (
                <div className="bg-amber-50 p-4 rounded-xl">
                  <h4 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
                    <Info size={18} className="text-amber-600" />
                    Important Notes
                  </h4>
                  <ul className="list-disc pl-5 m-0 space-y-1.5 marker:text-amber-500">
                    {structuredData.notes.map((note: string, i: number) => (
                      <li key={i} className="text-amber-800 text-sm">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{note}</ReactMarkdown>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {structuredData.summary && (
                <div className="bg-indigo-50/50 p-4 rounded-xl">
                  <p className="text-slate-800 text-sm sm:text-base font-medium leading-relaxed m-0">
                    {structuredData.summary}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="prose prose-slate prose-sm max-w-none sm:prose-base prose-p:leading-relaxed prose-a:text-indigo-600 hover:prose-a:text-indigo-700 prose-ul:my-2 prose-ol:my-2 prose-li:my-0.5 prose-headings:text-slate-900 prose-headings:my-3 prose-h1:text-xl prose-h2:text-lg prose-h3:text-base prose-hr:my-4 prose-blockquote:my-2 prose-blockquote:border-l-indigo-500 prose-blockquote:bg-indigo-50/50 prose-blockquote:py-1 prose-blockquote:px-3 prose-blockquote:rounded-r-lg prose-blockquote:not-italic prose-blockquote:text-slate-700">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
            </div>
          )}
            </div>
          )}
        </div>
      </div>
      {formattedTime && (
        <div className={`text-xs text-slate-400 mt-1 font-medium ${isUser ? "text-right pr-[52px]" : "text-left pl-[52px]"}`}>
          {formattedTime}
        </div>
      )}
      </div>
    </div>
  );
}
