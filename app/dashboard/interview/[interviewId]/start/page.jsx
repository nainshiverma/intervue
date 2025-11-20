// "use client"
// import React, { useEffect, useState } from "react";
// import { db } from "../../../../../utils/db";
// import { MockInterview } from "../../../../../utils/schema";
// import { eq } from "drizzle-orm";
// import QuestionsSection from './_components/QuestionsSection';
// import RecordAnswerSection from './_components/RecordAnswerSection';
// import { Button } from "../../../../../components/ui/button";
// import Link from 'next/link'; 

// function StartInterview({ params }) {
//   const [interviewData, setInterviewData] = useState();
//   const [mockInterviewQuestion, setMockInterviewQuestion] = useState([]);
//   const [activeQuestionIndex, setactiveQuestionIndex] = useState(0);
  

//   useEffect(() => {
//     GetInterviewDetails();
//   }, []);

//   const GetInterviewDetails = async () => {
//     const result = await db
//       .select()
//       .from(MockInterview)
//       .where(eq(MockInterview.mockId, params.interviewId));

//     const jsonMockResp = JSON.parse(result[0].jsonMockResp);
//     setMockInterviewQuestion(jsonMockResp);
//     setInterviewData(result[0]);

//     console.log("✅ Interview Loaded:", result[0]);
//   };

//   return (
//     <div className="p-5">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
//             {/* Questions */}
//             <QuestionsSection 
//             mockInterviewQuestion = {mockInterviewQuestion}
//             activeQuestionIndex={activeQuestionIndex}
//             />

//             {/* Video/Audio Recording */}
//             <RecordAnswerSection
//             mockInterviewQuestion = {mockInterviewQuestion}
//             activeQuestionIndex={activeQuestionIndex}
//             interviewData={interviewData}
//             />
            

//         </div>
//         <div className="flex justify-end gap-6">
//          {
//          activeQuestionIndex>0&&
//          <Button  className="bg-blue-900 text-white"  onClick={()=>setactiveQuestionIndex(activeQuestionIndex-1)}>Previous Question</Button>
//          }
//           {
//           activeQuestionIndex!=mockInterviewQuestion?.length-1 &&
//           <Button  className="bg-blue-900 text-white"  onClick={()=>setactiveQuestionIndex(activeQuestionIndex+1)}>Next Question</Button>
//           }
//           {
//           activeQuestionIndex==mockInterviewQuestion?.length-1 &&
//           <Link href={'/dashboard/interview/'+interviewData?.mockId+"/feedback"}>
//             <Button  className="bg-blue-900 text-white" >End Interview</Button>
//           </Link>
           
//            }
//         </div>
    
        
      
//     </div>
//   );
// }

// export default StartInterview;





"use client";

import React, { useEffect, useState } from "react";
import { db } from "../../../../../utils/db";
import { MockInterview } from "../../../../../utils/schema";
import { eq } from "drizzle-orm";
import QuestionsSection from "./_components/QuestionsSection";
import dynamic from "next/dynamic";
import { Button } from "../../../../../components/ui/button";
import Link from "next/link";

export default function StartInterview({ params }) {

    const RecordAnswerSection = dynamic(
    () => import("./_components/RecordAnswerSection"),
    { ssr: false }
  );
  // ✅ Unwrap params (fixes the Next.js warning)
  const { interviewId } = React.use(params);

  const [interviewData, setInterviewData] = useState();
  const [mockInterviewQuestion, setMockInterviewQuestion] = useState([]);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);

  useEffect(() => {
    GetInterviewDetails();
  }, []);

  const GetInterviewDetails = async () => {
    const result = await db
      .select()
      .from(MockInterview)
      .where(eq(MockInterview.mockId, interviewId));

    const jsonMockResp = JSON.parse(result[0].jsonMockResp);

    setMockInterviewQuestion(jsonMockResp);
    setInterviewData(result[0]);

    console.log("✅ Interview Loaded:", result[0]);
  };

  return (
    <div className="p-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Questions */}
        <QuestionsSection
          mockInterviewQuestion={mockInterviewQuestion}
          activeQuestionIndex={activeQuestionIndex}
        />

        {/* Video/Audio Recording */}
        <RecordAnswerSection
          mockInterviewQuestion={mockInterviewQuestion}
          activeQuestionIndex={activeQuestionIndex}
          interviewData={interviewData}
        />
      </div>

      <div className="flex justify-end gap-6 mt-6">
        {activeQuestionIndex > 0 && (
          <Button
            className="bg-blue-900 text-white"
            onClick={() => setActiveQuestionIndex(activeQuestionIndex - 1)}
          >
            Previous Question
          </Button>
        )}

        {activeQuestionIndex !== mockInterviewQuestion.length - 1 && (
          <Button
            className="bg-blue-900 text-white"
            onClick={() => setActiveQuestionIndex(activeQuestionIndex + 1)}
          >
            Next Question
          </Button>
        )}

        {activeQuestionIndex === mockInterviewQuestion.length - 1 && (
          <Link href={`/dashboard/interview/${interviewData?.mockId}/feedback`}>
            <Button className="bg-blue-900 text-white">End Interview</Button>
          </Link>
        )}
      </div>
    </div>
  );
}
