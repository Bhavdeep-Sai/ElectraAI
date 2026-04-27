import { FileText, Users, HelpCircle } from "lucide-react";

export default function ElectionInfoCards() {
  const cards = [
    {
      title: "EVM & VVPAT",
      description: "Electronic Voting Machines and Voter Verifiable Paper Audit Trail ensure secure and verifiable voting.",
      icon: <FileText className="text-indigo-600" size={24} />,
      bg: "bg-indigo-50",
    },
    {
      title: "Eligibility",
      description: "Any Indian citizen 18 years or older on the qualifying date can register to vote.",
      icon: <Users className="text-emerald-600" size={24} />,
      bg: "bg-emerald-50",
    },
    {
      title: "NOTA",
      description: "None of the Above option allows you to express dissatisfaction with all contesting candidates.",
      icon: <HelpCircle className="text-amber-600" size={24} />,
      bg: "bg-amber-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {cards.map((card, idx) => (
        <div key={idx} className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-slate-100 transition-all hover:shadow-md hover:-translate-y-1">
          <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${card.bg}`}>
            {card.icon}
          </div>
          <h3 className="mb-2 text-lg font-semibold text-slate-900">{card.title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">{card.description}</p>
        </div>
      ))}
    </div>
  );
}
