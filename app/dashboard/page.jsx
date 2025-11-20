// app/dashboard/page.jsx
import InterviewList from "./_components/InterviewList";
import React from "react";
import AddInterview from "./_components/AddInterview";
export default function DashboardPage() {
  return (
    <div>
      <h2  className='font-bold text-2xl text-blue-900'>Dashboard</h2>
      <h2  className='text-gray-500'>Create and Start Your Personalized AI Mock Interview</h2>

      <div className='grid grid-col-1 md:grid-cols-3 '>
          <AddInterview/>
      </div>
      {/* Previous Interview List */}
      <InterviewList/>
        
    </div>
  );
}

