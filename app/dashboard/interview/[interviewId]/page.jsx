"use client";

import React, { useEffect, useState } from "react";
import { db } from "../../../../utils/db";
import { MockInterview } from "../../../../utils/schema";
import { eq } from "drizzle-orm";
import Webcam from "react-webcam";
import { Lightbulb, WebcamIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import Link from "next/link";


// ✅ params is now a Promise in Next.js 15 — we must unwrap it
function Interview({ params }) {
  const [interviewId, setInterviewId] = useState(null);
  const [interviewData, setInterviewData]= useState(null);
  const [webCamEnabled , setwebCamEnabled]=useState(false);


  // ✅ Unwrap the params Promise
  useEffect(() => {
    async function unwrapParams() {
      const resolvedParams = await params;
      setInterviewId(resolvedParams.interviewId);
    }
    unwrapParams();
  }, [params]);

  // ✅ Fetch DB data once interviewId is ready
  useEffect(() => {
    if (interviewId) {
      GetInterviewDetails(interviewId);
    }
  }, [interviewId]);

  const GetInterviewDetails = async (id) => {
    const result = await db
      .select()
      .from(MockInterview)
      .where(eq(MockInterview.mockId, id));

    console.log("✅ DB result:", result);
    setInterviewData(result[0]);
  };

  return (
    <div className='my-10 '>
      <h1 className="text-2xl font-bold mb-8 text-center">Let's Start The Interview</h1>


      <div className="grid grid-cols-1 md:grid-cols-2 ">


         <div className="">
            {interviewData ? (
            <div className="flex flex-col my-5 gap-2 p-5 rounded-lg border">
            
                <h2 className="text-lg"><strong>Job Role / Position: </strong> {interviewData.jobPosition}</h2>
                <p className="text-lg"><strong>Description: </strong> {interviewData.jobDesc}</p>
                <p className="text-lg"><strong>Experience: </strong> {interviewData.jobExperience} years</p>
            </div>
            ) : (
            <p className="text-lg">Loading interview details...</p>
            )}

            <div className="p-5 border rounded-lg border-blue-200 bg-blue-100">
                <h2 className="flex gap-2 items-center">
                    <Lightbulb className="text-yellow-400"/><strong className="text-blue-950">Information</strong>
                </h2>
                <h2 className="mt-3 text-blue-950"><p>{process.env.NEXT_PUBLIC_SOME_INFORMATION}</p></h2>
                

            </div>
        </div>



            <div>
                {
                    webCamEnabled? 
                    (
                    <Webcam 
                        onUserMedia = {()=>setwebCamEnabled(true)}
                        onUserMediaError={()=>setwebCamEnabled(false)}
                        style={{
                            height:300,
                            width:300
                        }}
                    />
                    )
                    :  (
                        <div className="flex flex-col items-center">
                            <WebcamIcon className="h-32 w-32 p-4 my-2 bg-secondary rounded-lg border" />
                            <Button
                                    onClick={() => setwebCamEnabled(true)}
                                    variant="ghost"
                                    className="mt-4  px-4 py-2 rounded-lg hover:bg-blue-200"
                                >
                                    Please Enable Webcam and Microphone
                            </Button>
                        </div>
                    )
                }

            </div>
        </div>

        <div className="flex justify-end items-end ">
            {interviewId && (
        <Link href={`/dashboard/interview/${interviewId}/start`}>
            <Button className="bg-blue-900">Start Interview</Button>
        </Link>
        )}
        </div>
         
    </div>
  );
}

export default Interview;
