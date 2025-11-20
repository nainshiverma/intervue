"use client";

import React, { useEffect, useState } from "react";
import { UserAnswer } from "../../../../../utils/schema";
import { db } from "../../../../../utils/db";
import { eq } from "drizzle-orm";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../../../../components/ui/collapsible";
import { ChevronsUpDown } from "lucide-react";
import { Button } from "../../../../../components/ui/button";
import { useRouter } from "next/navigation";

export default function Feedback({ params }) {
  // ✅ Unwrap params the new Next.js way
  const { interviewId } = React.use(params);

  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const GetFeedback = async () => {
      try {
        const result = await db
          .select()
          .from(UserAnswer)
          .where(eq(UserAnswer.mockIdRef, interviewId))
          .orderBy(UserAnswer.id);

        setFeedbackList(result || []);
      } catch (err) {
        console.error("Error fetching feedback:", err);
      } finally {
        setLoading(false);
      }
    };

    if (interviewId) GetFeedback();
  }, [interviewId]);

  const overallRating = feedbackList.length
    ? Math.round(
        feedbackList.reduce(
          (acc, item) => acc + Number(item.rating || 0),
          0
        ) / feedbackList.length
      )
    : 0;

  if (loading)
    return <p className="p-10 text-gray-500">Loading...</p>;

  return (
    <div className="p-10">
      {feedbackList.length === 0 ? (
        <h2 className="font-bold text-xl text-gray-500">
          Oops! You Have Not Performed Any Mock Interview 🙁
        </h2>
      ) : (
        <>
          <h2 className="text-3xl font-bold text-green-500">
            Congratulations! 🎉
          </h2>
          <h2 className="text-xl font-semibold mt-2">
            Here is your Feedback 📝
          </h2>

          <h3 className="text-gray-600 text-lg my-2">
            Overall Rating:{" "}
            <strong className="text-black">{overallRating}/10</strong>
          </h3>

          <p className="text-lg text-gray-500 mb-4">
            Below is a list of all questions, your answers, feedback, and correct answers.
          </p>

          {feedbackList.map((item, index) => (
            <Collapsible key={index} className="border rounded-lg my-2 mt-5">
              <CollapsibleTrigger className="p-3 bg-gray-100 font-semibold flex justify-between my-2 text-left gap-7 w-full">
                <span className="flex-1 text-left">{item.question}</span>
                <ChevronsUpDown className="h-4 w-4" />
              </CollapsibleTrigger>

              <CollapsibleContent className="p-3 bg-gray-50 space-y-3">
                <p className="p-2 border rounded-lg text-red-700">
                  <strong>Your Answer:</strong> {item.userAns}
                </p>

                <p className="p-2 border rounded-lg text-green-700">
                  <strong>Correct Answer:</strong> {item.correctAns}
                </p>

                <p className="p-2 border rounded-lg text-blue-700">
                  <strong>Feedback:</strong> {item.feedback}
                </p>

                <p>
                  <strong>Rating:</strong> {item.rating}/10
                </p>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </>
      )}

      <Button
        className="bg-blue-950 mt-2"
        onClick={() => router.replace("/dashboard")}
      >
        Go Home 🏛️
      </Button>
    </div>
  );
}
