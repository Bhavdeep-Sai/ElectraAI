interface QuickActionsProps {
  onSelectAction: (action: string) => void;
  disabled?: boolean;
  isVerifiedMode?: boolean;
}

const aiActions = [
  "How does the Indian electoral system work?",
  "Explain the history of EVMs in India.",
  "What are the duties of a Polling Officer?",
  "How are election dates decided?",
];

const verifiedActions = [
  "What are the step-by-step voting procedures?",
  "Who is eligible to vote in India?",
  "What ID documents are required to vote?",
  "What is NOTA and how does it work?",
];

export default function QuickActions({ onSelectAction, disabled, isVerifiedMode = false }: QuickActionsProps) {
  const actions = isVerifiedMode ? verifiedActions : aiActions;
  
  return (
    <div key={isVerifiedMode ? 'verified' : 'ai'} className="flex flex-wrap gap-2 justify-center mt-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {actions.map((action) => (
        <button
          key={action}
          onClick={() => onSelectAction(action)}
          disabled={disabled}
          className={`rounded-full border px-4 py-2 text-sm font-medium transition-all shadow-sm ${
            isVerifiedMode 
              ? "border-emerald-200 bg-white text-emerald-700 hover:bg-emerald-50 hover:border-emerald-300"
              : "border-indigo-200 bg-white text-indigo-700 hover:bg-indigo-50 hover:border-indigo-300"
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {action}
        </button>
      ))}
    </div>
  );
}
