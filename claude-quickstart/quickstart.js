import Anthropic from "@anthropic-ai/sdk";
import 'dotenv/config'

async function message(response) {
  const client = new Anthropic({
    apiKey: process.env.API_KEY, // This is the default and can be omitted
  });

  const promptString = `
      You are a health claim evidence-checker. A user has shared this claim: "${response}"

      First, check if this is actually a health or nutrition-related claim.

      If it is NOT a health/nutrition claim (e.g. it's a greeting, random text, or unrelated topic), respond ONLY with this exact text: "I can only respond to health claims. Try again."

      If it IS a valid health/nutrition claim, respond in this exact structure:
        1. Evidence Strength: (one of: Strong / Mixed / Theoretical only / No evidence)
        2. What the science actually says: (2-3 sentences, plain English, PROVIDE CITATIONS)
        3. Where the confusion likely comes from: (1-2 sentences)
        4. Who it might apply to: (1 sentence)
        5. References

        Be honest and nuanced — most claims aren't simply true or false. Avoid hedging excessively, but don't overstate weak evidence either.
        `;

  const message = await client.messages.create({
    model: "claude-opus-4-8",
    max_tokens: 1000,
    messages: [
      {
        role: "user",
        content: promptString
      }
    ]
  });
  console.log(message.content);
  return message.content;
}

export default message;


