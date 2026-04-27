export interface VerifiedData {
  keywords: string[];
  response: {
    title: string;
    explanation: string[];
    notes: string[];
    summary: string;
  };
}

export const electionData: VerifiedData[] = [
  {
    keywords: ["voting steps", "how to vote", "process of voting", "step by step voting", "cast vote"],
    response: {
      title: "Step-by-Step Voting Process",
      explanation: [
        "**Step 1:** Check your name on the voter list. You can do this online on the Election Commission website or via the Voter Helpline app.",
        "**Step 2:** Find your polling booth. Your voter slip will have the details of your designated polling station.",
        "**Step 3:** Carry a valid ID. Bring your Voter ID (EPIC) or another approved photo ID (like Aadhaar, PAN card, or Passport) to the booth.",
        "**Step 4:** Identity verification. Inside the booth, the First Polling Officer will check your name on the list and verify your ID document.",
        "**Step 5:** Marking the finger. The Second Polling Officer will mark your left forefinger with indelible ink, give you a slip, and take your signature.",
        "**Step 6:** Deposit the slip. Give the slip to the Third Polling Officer, who will then allow you to proceed to the voting compartment.",
        "**Step 7:** Cast your vote on the EVM. Press the blue button next to the symbol of the candidate you wish to vote for. A red light will glow, and you will hear a beep sound.",
        "**Step 8:** Verify on VVPAT. Look at the VVPAT machine's transparent window. You will see a printed slip with the serial number, name, and symbol of your chosen candidate for 7 seconds before it falls into the sealed drop box."
      ],
      notes: [
        "Mobile phones, cameras, or any other recording devices are strictly prohibited inside the polling booth.",
        "If you press the wrong button on the EVM, it cannot be undone. Be careful before pressing the button.",
        "If the VVPAT does not show your vote correctly, inform the Presiding Officer immediately."
      ],
      summary: "Voting involves identity verification at the booth, marking your finger, casting your vote on the EVM, and verifying it via the VVPAT slip."
    }
  },
  {
    keywords: ["eligibility", "who can vote", "can i vote", "age limit", "voter age"],
    response: {
      title: "Eligibility to Vote in India",
      explanation: [
        "To be eligible to vote in Indian elections, you must meet the following criteria:",
        "**Citizenship:** You must be a citizen of India.",
        "**Age:** You must be at least 18 years old on the qualifying date (usually January 1st of the year of revision of the electoral roll).",
        "**Residence:** You must be an ordinary resident of the polling area where you wish to enroll.",
        "**Disqualification:** You must not be disqualified from voting under any law relating to corrupt practices or other offenses."
      ],
      notes: [
        "NRIs (Non-Resident Indians) holding an Indian passport are eligible to vote but must be physically present at their registered polling station.",
        "Having a Voter ID card is not enough; your name must be present in the current electoral roll (voter list) of your constituency to cast a vote."
      ],
      summary: "Any Indian citizen aged 18 or above, ordinarily residing in a constituency and not disqualified, is eligible to vote."
    }
  },
  {
    keywords: ["documents", "id proof", "what to carry", "voter id", "epic", "aadhaar"],
    response: {
      title: "Documents Required for Voting",
      explanation: [
        "While the Voter ID (EPIC) is the preferred document, the Election Commission of India allows several other photo identity documents for voting:",
        "1. **Voter ID Card (EPIC)**",
        "2. **Aadhaar Card**",
        "3. **PAN Card**",
        "4. **Driving License**",
        "5. **Indian Passport**",
        "6. **Passbooks with photograph** issued by Bank/Post Office",
        "7. **Smart Card** issued by RGI under NPR",
        "8. **MNREGA Job Card**",
        "9. **Health Insurance Smart Card** issued under the scheme of Ministry of Labour",
        "10. **Pension document with photograph**",
        "11. **Service Identity Cards** with photograph issued to employees by Central/State Govt./PSUs/Public Limited Companies",
        "12. **Official identity cards** issued to MPs/MLAs/MLCs",
        "13. **Unique Disability ID (UDID) Card**, Ministry of Social Justice & Empowerment, Government of India"
      ],
      notes: [
        "Even if you have these documents, your name MUST be on the voter list to cast your vote.",
        "If you have an EPIC but there is a clerical error (like a spelling mistake), you can still vote if your identity can be established."
      ],
      summary: "You can vote using your Voter ID or any of the 12 other approved alternate photo identity documents, provided your name is on the voter list."
    }
  },
  {
    keywords: ["nota", "none of the above", "what is nota", "reject candidates"],
    response: {
      title: "Understanding NOTA (None of the Above)",
      explanation: [
        "**What is NOTA?** NOTA stands for 'None of the Above'. It is an option provided on the Electronic Voting Machine (EVM) at the end of the candidate list.",
        "**Purpose:** NOTA allows voters to express their disapproval of all the candidates contesting in their constituency. It gives voters the right to reject.",
        "**How to use NOTA:** Like any other candidate, press the button next to the NOTA symbol on the EVM.",
        "**Impact on Election Results:** Currently in India, NOTA does not affect the outcome of the election. The candidate with the highest number of valid votes (excluding NOTA) wins, even if NOTA receives the maximum number of votes."
      ],
      notes: [
        "NOTA is a way to express a negative opinion democratically but does not lead to a re-election if it gets the majority.",
        "The NOTA symbol is a ballot paper with a black cross across it."
      ],
      summary: "NOTA allows voters to officially register their rejection of all candidates, though it currently does not invalidate the election results if it gets the highest votes."
    }
  }
];

export function getVerifiedResponse(query: string): string | null {
  const lowercaseQuery = query.toLowerCase();
  
  for (const item of electionData) {
    if (item.keywords.some(keyword => lowercaseQuery.includes(keyword))) {
      return JSON.stringify(item.response);
    }
  }
  
  return JSON.stringify({
    title: "Information Not Available in Verified Database",
    explanation: [
      "I couldn't find verified static information matching your exact question.",
      "Verified Mode only contains specific pre-approved information regarding:",
      "1. Step-by-step voting process",
      "2. Voting eligibility",
      "3. Required documents/ID proofs",
      "4. Information about NOTA"
    ],
    notes: [
      "Please switch back to 'AI Mode' to ask general questions or rephrase your question to match one of the topics above."
    ],
    summary: "This specific information is not in the static verified database."
  });
}
