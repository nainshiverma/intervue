


// import { GoogleGenerativeAI } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

// export async function chatSession(InputPrompt) {
//   try {
//     const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

//     const result = await model.generateContent(InputPrompt);

//     // ✅ Correct way to get text output
//     const text = result.response.text();

//     return text;
//   } catch (error) {
//     console.error("Gemini API Error:", error);
//     throw error;
//   }
// }



import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

export async function chatSession(InputPrompt, retries = 3) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const result = await model.generateContent(InputPrompt);
    return result.response.text();
  } catch (error) {
    if (error.message?.includes("429") && retries > 0) {
      console.warn(`⚠️ Gemini rate limit hit — retrying (${retries})...`);
      await new Promise((res) => setTimeout(res, 2000)); // wait 2 seconds
      return chatSession(InputPrompt, retries - 1);
    }
    console.error("Gemini API Error:", error);
    throw error;
  }
}


export async function safeGeminiJSON(prompt) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error("Gemini JSON Helper Error:", error);
    throw error;
  }
}

