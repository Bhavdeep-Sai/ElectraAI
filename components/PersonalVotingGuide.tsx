"use client";

import { useState } from "react";
import { User, MapPin, CheckCircle, FileText, AlertCircle, ChevronRight, Info } from "lucide-react";

const INDIAN_STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

export default function PersonalVotingGuide() {
  const [age, setAge] = useState<string>("");
  const [state, setState] = useState<string>("");
  const [stateQuery, setStateQuery] = useState<string>("");
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [isFirstTime, setIsFirstTime] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [result, setResult] = useState<any>(null);

  // Filter states based on query
  const filteredStates = INDIAN_STATES.filter(s => 
    s.toLowerCase().includes(stateQuery.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call for better UX
    setTimeout(() => {
      const ageNum = parseInt(age, 10);
      const isEligible = ageNum >= 18;
      
      setResult({
        isEligible,
        state,
        isFirstTime,
        age: ageNum
      });
      setIsSubmitting(false);
    }, 800);
  };

  const resetForm = () => {
    setResult(null);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-y-auto w-full">
      <div className="max-w-4xl mx-auto w-full p-6 lg:p-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <div className="p-2.5 bg-indigo-100 rounded-xl text-indigo-600">
              <User className="h-6 w-6" />
            </div>
            Personal Voting Guide
          </h1>
          <p className="text-slate-500 mt-2 text-lg">
            Get customized information on your eligibility, required documents, and voting steps.
          </p>
        </div>

        {!result ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200">
            <div className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Age Input */}
                  <div className="space-y-2">
                    <label htmlFor="age" className="block text-sm font-medium text-slate-700">
                      Your Age
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        id="age"
                        min="1"
                        max="120"
                        required
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="block w-full rounded-xl border-slate-300 bg-slate-50 py-3 pl-4 pr-10 text-slate-900 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm shadow-sm transition-colors border [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        placeholder="e.g. 21"
                      />
                    </div>
                  </div>

                  {/* State Dropdown */}
                  <div className="space-y-2 relative">
                    <label htmlFor="state" className="block text-sm font-medium text-slate-700">
                      Your State/UT
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search or select your state"
                        value={isDropdownOpen ? stateQuery : (state || stateQuery)}
                        onChange={(e) => {
                          setStateQuery(e.target.value);
                          setState("");
                          setIsDropdownOpen(true);
                        }}
                        onFocus={() => {
                          setIsDropdownOpen(true);
                          if (state) setStateQuery("");
                        }}
                        onBlur={() => {
                          // Delay closing to allow click event on option to fire
                          setTimeout(() => {
                            setIsDropdownOpen(false);
                            if (!state) setStateQuery(""); // Reset to empty if no state was selected
                            else setStateQuery(state);
                          }, 200);
                        }}
                        className="block w-full text-left rounded-xl border-slate-300 bg-slate-50 py-3 pl-4 pr-10 text-slate-900 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm shadow-sm transition-colors border"
                      />
                      <MapPin className="pointer-events-none absolute right-3 top-3.5 h-5 w-5 text-slate-400" />
                      
                      {isDropdownOpen && (
                        <div className="absolute z-50 mt-1 w-full bg-white border border-slate-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
                          <ul className="py-1">
                            {filteredStates.length > 0 ? (
                              filteredStates.map((s) => (
                                <li key={s}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setState(s);
                                      setStateQuery(s);
                                      setIsDropdownOpen(false);
                                    }}
                                    className={`w-full text-left px-4 py-2 text-sm hover:bg-indigo-50 hover:text-indigo-700 transition-colors ${state === s ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-700'}`}
                                  >
                                    {s}
                                  </button>
                                </li>
                              ))
                            ) : (
                              <li className="px-4 py-3 text-sm text-slate-500">No states found.</li>
                            )}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* First Time Voter Toggle */}
                <div className="flex items-center justify-between p-5 rounded-xl border border-slate-200 bg-slate-50">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-slate-900">First-time Voter?</span>
                    <span className="text-xs text-slate-500 mt-1">Check this if you have never registered to vote before.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsFirstTime(!isFirstTime)}
                    className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 ${
                      isFirstTime ? 'bg-indigo-600' : 'bg-slate-200'
                    }`}
                    role="switch"
                    aria-checked={isFirstTime}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        isFirstTime ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting || !age || !state}
                    className="w-full flex items-center justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Generating Guide...
                      </span>
                    ) : (
                      "Generate My Voting Guide"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Eligibility Status */}
            <div className={`p-6 rounded-2xl border ${result.isEligible ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}>
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-full ${result.isEligible ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                  {result.isEligible ? <CheckCircle className="h-6 w-6" /> : <AlertCircle className="h-6 w-6" />}
                </div>
                <div>
                  <h3 className={`text-lg font-bold ${result.isEligible ? 'text-emerald-900' : 'text-red-900'}`}>
                    {result.isEligible ? "You are eligible to vote!" : "Not yet eligible to vote."}
                  </h3>
                  <p className={`mt-1 text-sm ${result.isEligible ? 'text-emerald-700' : 'text-red-700'}`}>
                    {result.isEligible 
                      ? `Based on your age (${result.age}), you meet the age requirement to vote in ${result.state}.` 
                      : `The minimum voting age in India is 18. You will be eligible in ${18 - result.age} year(s).`}
                  </p>
                </div>
              </div>
            </div>

            {result.isEligible && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Steps to Vote */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2.5 bg-indigo-100 text-indigo-600 rounded-lg">
                      <ChevronRight className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">Your Next Steps</h3>
                  </div>
                  
                  <div className="space-y-6 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                    <ul className="space-y-6">
                      {result.isFirstTime && (
                        <li className="flex gap-4">
                          <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-bold text-sm shrink-0 border-2 border-white shadow-sm z-10">
                            1
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-slate-900">Register as a Voter</h4>
                            <p className="text-sm text-slate-500 mt-1">Submit Form 6 online via the Voter Service Portal or offline.</p>
                          </div>
                        </li>
                      )}
                      <li className="flex gap-4">
                        <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 font-bold text-sm shrink-0 border-2 border-white shadow-sm z-10">
                          {result.isFirstTime ? '2' : '1'}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">Check Name in Electoral Roll</h4>
                          <p className="text-sm text-slate-500 mt-1">Verify your name is listed in the {result.state} voter list.</p>
                        </div>
                      </li>
                      <li className="flex gap-4">
                        <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 font-bold text-sm shrink-0 border-2 border-white shadow-sm z-10">
                          {result.isFirstTime ? '3' : '2'}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">Find Polling Booth</h4>
                          <p className="text-sm text-slate-500 mt-1">Locate your designated booth online or on the ECI app before election day.</p>
                        </div>
                      </li>
                      <li className="flex gap-4">
                        <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 font-bold text-sm shrink-0 border-2 border-white shadow-sm z-10">
                          {result.isFirstTime ? '4' : '3'}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">Cast Your Vote</h4>
                          <p className="text-sm text-slate-500 mt-1">Take your ID proof to the booth and cast your vote via EVM.</p>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Required Documents */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2.5 bg-amber-100 text-amber-600 rounded-lg">
                      <FileText className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">Required Documents</h3>
                  </div>
                  
                  <div className="bg-slate-50 rounded-xl p-4 mb-4 flex items-start gap-3 border border-slate-100">
                    <Info className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-600">
                      You must carry <span className="font-semibold text-slate-900">one</span> of the following original ID proofs to the polling station.
                    </p>
                  </div>
                  
                  <ul className="space-y-3">
                    {[
                      "Voter ID Card (EPIC)",
                      "Aadhaar Card",
                      "PAN Card",
                      "Driving License",
                      "Indian Passport",
                      "Passbooks with photograph"
                    ].map((doc, idx) => (
                      <li key={idx} className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 bg-white hover:border-indigo-100 hover:bg-indigo-50/50 transition-colors">
                        <div className="h-2 w-2 rounded-full bg-indigo-400"></div>
                        <span className="text-sm font-medium text-slate-700">{doc}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <p className="text-xs text-slate-400 mt-4 text-center">
                    Note: Your name must also be on the voter list.
                  </p>
                </div>
              </div>
            )}

            <div className="pt-4 flex justify-center pb-10">
              <button
                onClick={resetForm}
                className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors bg-white px-6 py-2.5 border border-slate-200 rounded-xl shadow-sm hover:shadow"
              >
                Start Over
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
