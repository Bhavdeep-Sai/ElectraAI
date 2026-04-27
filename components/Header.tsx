export default function Header({ 
  isVerifiedMode, 
  setIsVerifiedMode,
  activeView,
  onResetChat
}: { 
  isVerifiedMode?: boolean, 
  setIsVerifiedMode?: (v: boolean) => void,
  activeView?: string,
  onResetChat?: () => void
}) {
  return (
    <header className="flex h-16 w-full shrink-0 items-center border-b border-slate-200 bg-white px-4 sm:px-6">
      <div className="flex flex-1 items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Logo is now in Sidebar, so here we can just show context or nothing, but let's keep a subtle title for mobile or context */}
          <span className="text-lg font-semibold tracking-tight text-slate-800 lg:hidden">
            Electra<span className="text-indigo-600">Ai</span>
          </span>
          <div className="hidden lg:flex items-center gap-3">
            <span className="text-sm font-medium text-slate-500 capitalize">
              {activeView === "chat" ? "Chat Session" : activeView?.replace("-", " ")}
            </span>
            {activeView === "chat" && (
              <button
                onClick={() => {
                  if (onResetChat) onResetChat();
                }}
                className="flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-md bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700 transition-colors border border-slate-200 shadow-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                New
              </button>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4">
          {setIsVerifiedMode && isVerifiedMode !== undefined && activeView === "chat" && (
            <div className="flex items-center gap-1 bg-slate-100/80 p-1 rounded-full border border-slate-200">
              <button
                onClick={() => setIsVerifiedMode(false)}
                className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-all ${
                  !isVerifiedMode ? "bg-white text-indigo-700 shadow-sm" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                AI Mode
              </button>
              <button
                onClick={() => setIsVerifiedMode(true)}
                className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-all ${
                  isVerifiedMode ? "bg-green-100 text-green-700 shadow-sm border border-green-200" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                Verified Mode
              </button>
            </div>
          )}
          <a
            href="https://eci.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-slate-400 hover:text-slate-600 transition-colors"
          >
            Election Commission of India
          </a>
        </div>
      </div>
    </header>
  );
}
