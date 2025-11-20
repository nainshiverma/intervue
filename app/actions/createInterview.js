"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { db } from "@/utils/db";
import { MockInterview } from "@/utils/schema";
import { v4 as uuidv4 } from "uuid";
import moment from "moment";

export async function createInterview({ jobPosition, jobDesc, jobExperience, userEmail }) {
  try {
    const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `
You are an AI that generates structured JSON only.
Given the following details:
Job Position: ${jobPosition}
Job Description: ${jobDesc}
Job Experience: ${jobExperience}

Return EXACTLY a JSON array of 5 objects, each having:
{
  "question": "string",
  "answer": "string (empty string for now)"
}
`;

    const result = await model.generateContent(prompt);
    const raw = result.response.text().replace(/```json|```/g, "").trim();

    let jsonResponse;
    try {
      jsonResponse = JSON.parse(raw);
    } catch {
      jsonResponse = [{ question: raw, answer: "" }];
    }

    const resp = await db.insert(MockInterview).values({
      mockId: uuidv4(),
      jsonMockResp: JSON.stringify(jsonResponse),
      jobPosition,
      jobDesc,
      jobExperience,
      createdBy: userEmail,
      createdAt: moment().format("DD-MM-YYYY"),
    }).returning({ mockId: MockInterview.mockId });

    return { success: true, mockId: resp[0].mockId };
  } catch (error) {
    console.error("❌ Gemini or DB error:", error);
    return { success: false, message: error.message };
  }
}

