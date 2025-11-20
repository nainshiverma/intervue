// "use client";

// import React, { useEffect, useState } from "react";
// import Webcam from "react-webcam";
// import Image from "next/image";
// import { Button } from "../../../../../../components/ui/button";
// import useSpeechToText from "react-hook-speech-to-text";
// import { Mic } from "lucide-react";
// import { toast } from "sonner";
// import { safeGeminiJSON } from "../../../../../../utils/GeminiAIModal";
// import { db } from "../../../../../../utils/db";
// import { UserAnswer } from "../../../../../../utils/schema";
// import { useUser } from "@clerk/nextjs";
// import moment from "moment";

// function RecordAnswerSection({ mockInterviewQuestion, activeQuestionIndex, interviewData }) {
//   const [userAnswer, setUserAnswer] = useState("");
//   const { user } = useUser();
//   const [loading, setLoading] = useState(false);
//   const [shouldSave, setShouldSave] = useState(false);

//   const { isRecording, results, startSpeechToText, stopSpeechToText } = useSpeechToText({
//     continuous: true,
//     useLegacyResults: false,
//   });

//   // Append speech-to-text output
//   useEffect(() => {
//     if (results?.length > 0) {
//       const latest = results[results.length - 1]?.transcript;
//       if (latest) setUserAnswer((prev) => (prev ? prev + " " + latest : latest));
//     }
//   }, [results]);

//   // Trigger save only ONCE after recording stops
//   useEffect(() => {
//     if (!isRecording && shouldSave && userAnswer.trim().length > 10) {
//       updateUserAnswer();
//       setShouldSave(false);
//     }
//   }, [isRecording]);

//   // Start & Stop Recording
//   const startStopRecording = () => {
//     if (isRecording) {
//       stopSpeechToText();

//       if (userAnswer.trim().length <= 0) {
//         toast.error("Please record a longer answer");
//         return;
//       }

//       setShouldSave(true);
//       return;
//     }

//     setUserAnswer(""); // reset before new recording
//     startSpeechToText();
//     toast("Recording started...");
//   };

//   // Save Answer + AI Evaluation
//   const updateUserAnswer = async () => {
//     setLoading(true);

//     const prompt = `
//       Question: ${mockInterviewQuestion[activeQuestionIndex]?.question}
//       User Answer: ${userAnswer}
//       Correct Answer: ${mockInterviewQuestion[activeQuestionIndex]?.answer}

//       Based ONLY on the question and user answer,
//       give rating (1-10) and a short feedback with improvement areas and also provide the correct answer in detail with examples.

//       Return STRICT JSON in this format ONLY:
//       {
//         "rating": number,
//         "feedback": "string"
//         "correctAnswer": "string"
        
//       }
//     `;

//     let aiResp;

//     try {
//       const aiRaw = await safeGeminiJSON(prompt);
//       const clean = aiRaw.replace(/```json|```/g, "").trim();
//       aiResp = JSON.parse(clean);

//       // Log feedback in JSON format ONLY
//       console.log("AI Feedback JSON:", JSON.stringify(aiResp, null, 2));
//     } catch (e) {
//       console.error("AI parsing failed:", e);
//       toast.error("AI feedback parsing failed");
//       setLoading(false);
//       return;
//     }

//     try {
//       await db.insert(UserAnswer).values({
//         mockIdRef: interviewData?.mockId,
//         question: mockInterviewQuestion[activeQuestionIndex]?.question,
//         correctAns: aiResp.correctAnswer,
//         userAns: userAnswer,
//         feedback: aiResp.feedback,
//         rating: aiResp.rating,
//         userEmail: user?.primaryEmailAddress?.emailAddress,
//         createdAt: moment().format("DD-MM-YYYY"),
//       });

//       toast.success("User Answer saved successfully!");
//       setUserAnswer("");
//     } catch (err) {
//       console.error("DB insert failed:", err);
//       toast.error("Failed to save answer");
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="flex flex-col items-center justify-center">
//       <div className="flex flex-col mt-20 justify-center items-center bg-black rounded-lg p-5 relative">
//         <Image
//           src="/webcam.png"
//           width={200}
//           height={200}
//           alt="Webcam overlay"
//           className="absolute opacity-40"
//         />
//         <Webcam
//           mirrored
//           style={{
//             height: 400,
//             width: 400,
//             zIndex: 10,
//             borderRadius: 5,
//           }}
//         />
//       </div>

//       <div className="flex gap-3 my-10">
//         <Button
//           disabled={loading}
//           variant="outline"
//           className="bg-blue-900 text-white"
//           onClick={startStopRecording}
//         >
//           {isRecording ? (
//             <span className="flex items-center gap-2">
//               <Mic className="animate-pulse" /> Stop Recording...
//             </span>
//           ) : (
//             "Record Answer"
//           )}
//         </Button>

//         <Button className="bg-blue-900 text-white" onClick={() => console.log(userAnswer)}>
//           Show Answer
//         </Button>
//       </div>
//     </div>
//   );
// }

// export default RecordAnswerSection;




"use client";

import React, { useEffect, useState } from "react";
import Webcam from "react-webcam";
import Image from "next/image";
import { Button } from "../../../../../../components/ui/button";
import useSpeechToText from "react-hook-speech-to-text";
import { Mic } from "lucide-react";
import { toast } from "sonner";
import { safeGeminiJSON } from "../../../../../../utils/GeminiAIModal";
import { db } from "../../../../../../utils/db";
import { UserAnswer } from "../../../../../../utils/schema";
import { useUser } from "@clerk/nextjs";
import moment from "moment";

function RecordAnswerSection({ mockInterviewQuestion, activeQuestionIndex, interviewData }) {
  const [userAnswer, setUserAnswer] = useState("");
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const [shouldSave, setShouldSave] = useState(false);

  const { isRecording, results, startSpeechToText, stopSpeechToText } =
    useSpeechToText({
      continuous: true,
      useLegacyResults: false,
    });

  // add speech-to-text output
  useEffect(() => {
    if (results?.length > 0) {
      const latest = results[results.length - 1]?.transcript;
      if (latest) {
        setUserAnswer((prev) => (prev ? prev + " " + latest : latest));
      }
    }
  }, [results]);

  // save the answer in database after the recording
  useEffect(() => {
    if (!isRecording && shouldSave && userAnswer.trim().length > 10) {
      updateUserAnswer();
      setShouldSave(false);
    }
  }, [isRecording]);

  const startStopRecording = () => {
    if (isRecording) {
      stopSpeechToText();

      if (userAnswer.trim().length < 10) {
        toast.error("Please speak a longer answer");
        return;
      }

      setShouldSave(true);
      return;
    }

    setUserAnswer("");
    startSpeechToText();
    toast("Recording started...");
  };

  // save answer and AI evaluation
  const updateUserAnswer = async () => {
    setLoading(true);

    const prompt = `
      Question: ${mockInterviewQuestion[activeQuestionIndex]?.question}
      User Answer: ${userAnswer}
      Correct Answer: ${mockInterviewQuestion[activeQuestionIndex]?.answer}

      Based ONLY on the question and user answer:
      - Give rating (1–10)
      - Give short friendly feedback
      - Provide a concisely correct answer

      Return ONLY this JSON format:
      {
        "rating": number,
        "feedback": "string",
        "correctAnswer": "string"
      }
    `;

    let aiResp;

    try {
      const aiRaw = await safeGeminiJSON(prompt);

      const clean = aiRaw.replace(/```json|```/g, "").trim();

      aiResp = JSON.parse(clean);

      // Log JSON feedback ONLY to console
      console.log("AI Feedback JSON →", JSON.stringify(aiResp, null, 2));
    } catch (err) {
      console.error("AI JSON parse failed:", err);
      toast.error("AI feedback parsing failed");
      setLoading(false);
      return;
    }

    try {
      await db.insert(UserAnswer).values({
        mockIdRef: interviewData?.mockId,
        question: mockInterviewQuestion[activeQuestionIndex]?.question,

        // match SCHEMA EXACTLY
        correctAns: aiResp.correctAnswer,
        userAns: userAnswer,
        feedback: aiResp.feedback,
        rating: String(aiResp.rating),

        userEmail: user?.primaryEmailAddress?.emailAddress,
        createdAt: moment().format("DD-MM-YYYY"),
      });

      toast.success("Answer saved!");
      setUserAnswer("");
    } catch (err) {
      console.error("DB Save Error:", err);
      toast.error("Database save failed");
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="flex flex-col mt-20 justify-center items-center bg-black rounded-lg p-5 relative">
        <Image
          src="/webcam.png"
          width={200}
          height={200}
          alt="Webcam overlay"
          className="absolute opacity-40"
        />

        <Webcam
          mirrored
          style={{
            height: 400,
            width: 400,
            zIndex: 10,
            borderRadius: 5,
          }}
        />
      </div>

      <div className="flex gap-3 my-10">
        <Button
          disabled={loading}
          variant="outline"
          className="bg-blue-900 text-white"
          onClick={startStopRecording}
        >
          {isRecording ? (
            <span className="flex items-center gap-2">
              <Mic className="animate-pulse" /> Stop Recording
            </span>
          ) : (
            "Start Recording"
          )}
        </Button>

        <Button className="bg-blue-900 text-white" onClick={() => console.log(userAnswer)}>
          Show Answer 
        </Button>
      </div>
    </div>
  );
}

export default RecordAnswerSection;
