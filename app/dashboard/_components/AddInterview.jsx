'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../../../components/ui/dialog';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Textarea } from '../../../components/ui/textarea';
import { chatSession } from '../../../utils/GeminiAIModal';
import { Loader2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { useUser } from '@clerk/nextjs';
import moment from 'moment';

import { db } from '../../../utils/db';
import { MockInterview } from '../../../utils/schema';
import { useRouter } from 'next/navigation';

function AddInterview() {
  const [openDialog, setOpenDialog] = useState(false);
  const [jobPosition, setJobPosition] = useState('');
  const [jobDesc, setJobDesc] = useState('');
  const [jobExperience, setJobExperience] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const { user } = useUser();

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let MockJsonResp = null; // ✅ FIXED: Declare variable

    const InputPrompt = `
      You are an AI that generates structured JSON only.
      Given the following details:
      Job Position: ${jobPosition}
      Job Description: ${jobDesc}
      Job Experience: ${jobExperience}

      Return EXACTLY a JSON array of 5 objects, each having:
      {
        "question": "string",
        "answer": ""
      }
    `;

    try {
      const result = await chatSession(InputPrompt);
      const rawText =
        typeof result === 'string'
          ? result
          : result?.response?.text?.() || '';

      const cleanText = rawText.replace(/```json|```/g, '').trim();

      try {
        MockJsonResp = JSON.parse(cleanText);
      } catch {
        console.warn('⚠ AI did not return JSON. Using fallback.');
        MockJsonResp = [{ question: cleanText, answer: '' }];
      }

      console.log('AI output:', MockJsonResp);
    } catch (error) {
      console.error('Gemini API Error:', error);
    }

    // 🧠 Insert into database
    let dbResp = null;

    if (MockJsonResp) {
      try {
        dbResp = await db
          .insert(MockInterview)
          .values({
            mockId: uuidv4(),
            jsonMockResp: JSON.stringify(MockJsonResp),
            jobPosition,
            jobDesc,
            jobExperience,
            createdBy: user?.primaryEmailAddress?.emailAddress || 'anonymous',
            createdAt: moment().format('DD-MM-YYYY'),
          })
          .returning({ mockId: MockInterview.mockId });

        console.log('DB Insert Success:', dbResp);
      } catch (dbErr) {
        console.error('DB Insert Error:', dbErr);
      }
    }

    setLoading(false);

    // 🎯 Redirect user ONLY if DB row created
    if (dbResp && dbResp.length > 0) {
      setOpenDialog(false);
      router.push(`/dashboard/interview/${dbResp[0].mockId}`);
    }
  };

  return (
    <div>
      <div
        className="p-5 border rounded-lg bg-secondary hover:shadow-md cursor-pointer transition-all"
        onClick={() => setOpenDialog(true)}
      >
        <h2 className="font-bold text-lg text-center">+ Create New Session</h2>
      </div>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              Tell us more about your interview
            </DialogTitle>
            <DialogDescription>
              Add details about your job description, role, and experience.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={onSubmit}>
            <div className="mt-7 my-3">
              <label className="font-bold">Job Role/Position</label>
              <Input
                placeholder="Ex. MERN Stack Developer"
                required
                value={jobPosition}
                onChange={(e) => setJobPosition(e.target.value)}
              />
            </div>

            <div className="my-3">
              <label className="font-bold">Job Description</label>
              <Textarea
                placeholder="Ex. JavaScript, React, Node.js, MongoDB"
                required
                value={jobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
              />
            </div>

            <div className="my-3">
              <label className="font-bold">Years of Experience</label>
              <Input
                placeholder="5"
                type="number"
                max="70"
                required
                value={jobExperience}
                onChange={(e) => setJobExperience(e.target.value)}
              />
            </div>

            <div className="flex gap-5 justify-end mt-4">
              <Button type="button" variant="ghost" onClick={() => setOpenDialog(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? <Loader2 className="animate-spin" /> : 'Start Interview'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default AddInterview;
