import { CheckCircle2, Info, AlertTriangle, FileText } from "lucide-react";

interface TopicSectionProps {
  topic: string;
}

export default function TopicSection({ topic }: TopicSectionProps) {
  const getContent = () => {
    switch (topic) {
      case "Voter Registration":
        return {
          title: "Voter Registration in India",
          description: "Everything you need to know about getting registered to vote in India.",
          sections: [
            {
              heading: "Forms Required",
              content: "Form 6 is used for first-time voters or shifting of constituency. Form 8 is for correction of details.",
              icon: <FileText className="text-emerald-500" size={20} />
            },
            {
              heading: "Online Process",
              content: "You can register online through the National Voters' Services Portal (NVSP) or the Voter Helpline App. You will need to upload proof of age and residence.",
              icon: <Info className="text-blue-500" size={20} />
            },
            {
              heading: "Verification",
              content: "After submission, a Booth Level Officer (BLO) may visit your residence for verification before your name is added to the electoral roll.",
              icon: <CheckCircle2 className="text-indigo-500" size={20} />
            }
          ]
        };
      case "EVM & VVPAT":
        return {
          title: "EVM & VVPAT Security",
          description: "Understanding Electronic Voting Machines and Voter Verifiable Paper Audit Trails.",
          sections: [
            {
              heading: "What is an EVM?",
              content: "An EVM consists of two units: a Control Unit and a Balloting Unit. They are standalone machines, not connected to the internet, making them immune to network hacking.",
              icon: <Info className="text-blue-500" size={20} />
            },
            {
              heading: "Role of VVPAT",
              content: "The VVPAT machine prints a slip with the candidate's serial number, name, and symbol. It is visible through a transparent window for 7 seconds before falling into a sealed drop box.",
              icon: <CheckCircle2 className="text-emerald-500" size={20} />
            },
            {
              heading: "Verification Process",
              content: "The Election Commission mandates the counting of VVPAT slips from 5 randomly selected polling stations per assembly constituency to verify EVM results.",
              icon: <AlertTriangle className="text-amber-500" size={20} />
            }
          ]
        };
      case "NOTA Rules":
        return {
          title: "None of the Above (NOTA)",
          description: "The right to register a negative vote without compromising voting secrecy.",
          sections: [
            {
              heading: "Purpose of NOTA",
              content: "NOTA allows voters to express dissatisfaction with all the candidates contesting in the election. It is listed as the last option on the EVM.",
              icon: <Info className="text-blue-500" size={20} />
            },
            {
              heading: "Impact on Results",
              content: "Currently, even if NOTA receives the highest number of votes in a constituency, the candidate with the second-highest number of votes is declared the winner.",
              icon: <AlertTriangle className="text-amber-500" size={20} />
            },
            {
              heading: "Systemic Effect",
              content: "While it doesn't change election outcomes, high NOTA votes serve as a strong message to political parties about candidate selection.",
              icon: <CheckCircle2 className="text-indigo-500" size={20} />
            }
          ]
        };
      case "Eligibility":
        return {
          title: "Voting Eligibility Criteria",
          description: "Who is eligible to participate in the Indian democratic process.",
          sections: [
            {
              heading: "Age Requirement",
              content: "You must be a citizen of India and 18 years of age or older on the qualifying date (usually January 1st of the year the electoral roll is revised).",
              icon: <CheckCircle2 className="text-emerald-500" size={20} />
            },
            {
              heading: "Ordinary Residency",
              content: "You must be an ordinary resident of the polling area where you wish to enroll. Non-Resident Indians (NRIs) can also register as overseas electors.",
              icon: <Info className="text-blue-500" size={20} />
            },
            {
              heading: "Disqualifications",
              content: "Individuals declared of unsound mind by a competent court or disqualified due to certain election-related offenses or corrupt practices cannot vote.",
              icon: <AlertTriangle className="text-amber-500" size={20} />
            }
          ]
        };
      default:
        return {
          title: "Topic Details",
          description: "Information about the selected topic.",
          sections: []
        };
    }
  };

  const data = getContent();

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 w-full">
      <div className="max-w-4xl mx-auto w-full p-8 md:p-12">
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{data.title}</h1>
          <p className="text-lg text-slate-600">{data.description}</p>
        </div>

        <div className="space-y-6">
          {data.sections.map((section, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex gap-4">
              <div className="flex-shrink-0 mt-1">
                {section.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{section.heading}</h3>
                <p className="text-slate-600 leading-relaxed">{section.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
