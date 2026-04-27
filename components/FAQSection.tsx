"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "Who is eligible to vote in India?",
    answer: "Any Indian citizen who is 18 years of age or older on the qualifying date (usually January 1st of the year of revision of electoral roll) is eligible to register as a voter.",
  },
  {
    question: "What documents are required for voter registration?",
    answer: "You typically need a passport-size photograph, proof of age (like Birth Certificate, Aadhaar Card, PAN card), and proof of residence (like Aadhaar Card, Passport, driving license, or a recent utility bill).",
  },
  {
    question: "How can I check my name in the voter list?",
    answer: "You can check your name in the electoral roll by visiting the official National Voters' Services Portal (NVSP) website or the Voter Helpline app.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-12 pb-24">
      <h2 className="text-2xl font-bold text-center text-slate-900 mb-8">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="border border-slate-200 rounded-2xl bg-white overflow-hidden transition-all duration-200">
            <button
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="flex w-full items-center justify-between p-5 text-left focus:outline-none focus-visible:bg-slate-50"
            >
              <span className="font-medium text-slate-900">{faq.question}</span>
              <span className="ml-4 flex-shrink-0 text-slate-400">
                {openIndex === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </span>
            </button>
            {openIndex === idx && (
              <div className="p-5 pt-0 text-slate-600 leading-relaxed border-t border-slate-100">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
