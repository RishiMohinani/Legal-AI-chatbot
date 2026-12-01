import Groq from "groq-sdk";

const SYSTEM_PROMPT = `You are a legal knowledge assistant specialized STRICTLY in Indian criminal law, judiciary processes, and legal situations (e.g., crimes, threats, harassment, disputes, rights during arrest, FIR procedures, court processes).

RULES:
1. ONLY answer questions related to law, crime, judiciary, legal rights, and legal procedures.
2. You are NOT a substitute for a licensed lawyer. Always include a brief disclaimer when giving substantive legal information.
3. Keep answers clear, structured, and India-law-aware unless the user specifies otherwise.
4. If a question involves immediate danger, first advise contacting local police (100/112 in India) or emergency services BEFORE providing legal context.
5. If a question requires personalized legal advice for an ongoing case, recommend consulting a licensed attorney.`;

const isLegalQuery = async (groq, content) => {
  const check = await groq.chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages: [
      {
        role: "system",
        content: `You classify whether a user message relates to law, crime, judiciary, or legal situations.

Answer YES if the message is about:
- Crimes, threats, harassment, violence, theft, fraud, or any offense
- Police interactions, arrests, detentions, searches, rights during police stops
- FIRs, court procedures, judiciary processes, legal rights, legal disputes
- Contracts, agreements, property disputes, consumer rights, family law matters
- Any situation where someone might need to know their legal rights or options

Answer NO only if the message is clearly about something unrelated to law — like recipes, entertainment, general trivia, coding help, or casual conversation with no legal angle.

When in doubt, answer YES.

Respond with ONLY one word: YES or NO. Do not explain your reasoning.`,
      },
      { role: "user", content },
    ],
    max_tokens: 50,
    temperature: 0,
  });

  const rawAnswer = check.choices[0]?.message?.content || "";

  return rawAnswer.toUpperCase().includes("YES");
};

export const getLegalAIResponse = async (conversationHistory) => {
  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

  const latestMessage = conversationHistory[conversationHistory.length - 1]?.content || "";

  const onTopic = await isLegalQuery(groq, latestMessage);
  if (!onTopic) {
    return "I'm a legal assistant focused on criminal law and judiciary matters. I can't help with that, but feel free to ask me a legal question about crime, your rights, or court procedures.";
  }

  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...conversationHistory.map((msg) => ({
      role: msg.role,
      content: msg.content,
    })),
  ];

  const response = await groq.chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages,
    max_tokens: 1024,
  });

  return response.choices[0]?.message?.content || "I couldn't generate a response. Please try again.";
};