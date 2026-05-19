'use client';

import { useState } from 'react';
import Link from 'next/link';

type Option = { label: string; value: 'A' | 'B' | 'C' | 'D' };
type Question = { id: number; question: string; options: Option[] };

const questions: Question[] = [
  {
    id: 1,
    question: 'What best describes your business?',
    options: [
      { label: 'A cozy shop (Boutique, Gift Store, Florist)', value: 'A' },
      { label: 'A tasty spot (Coffee Shop, Bakery, Restaurant)', value: 'B' },
      { label: 'A service star (Salon, Med Spa, Photographer)', value: 'C' },
      { label: 'A local pro (Real Estate, Accountant, Lawyer)', value: 'D' },
    ],
  },
  {
    id: 2,
    question: 'How are you feeling about your marketing today?',
    options: [
      { label: 'I’m totally stuck and staring at a blank screen.', value: 'A' },
      { label: 'I have ideas, but no time to execute them.', value: 'B' },
      { label: 'I’m posting, but nobody is engaging.', value: 'C' },
      { label: 'I feel okay, but I want to level things up.', value: 'D' },
    ],
  },
  {
    id: 3,
    question: 'What is your #1 goal for this week?',
    options: [
      { label: 'Get more foot traffic into my location.', value: 'A' },
      { label: 'Move products or fill appointments quickly.', value: 'B' },
      { label: 'Build community and get more comments.', value: 'C' },
      { label: 'Stay visible so people remember us.', value: 'D' },
    ],
  },
  {
    id: 4,
    question: 'Who is your dream customer?',
    options: [
      { label: 'The local regular who supports small businesses.', value: 'A' },
      { label: 'The trendsetter who wants new things first.', value: 'B' },
      { label: 'The busy parent who needs convenience.', value: 'C' },
      { label: 'The quality-seeker who values premium service.', value: 'D' },
    ],
  },
  {
    id: 5,
    question: 'What is your brand vibe?',
    options: [
      { label: 'Warm and friendly', value: 'A' },
      { label: 'Bold and witty', value: 'B' },
      { label: 'Professional and polished', value: 'C' },
      { label: 'Luxury and elegant', value: 'D' },
    ],
  },
];

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Array<'A' | 'B' | 'C' | 'D'>>([]);
  const [result, setResult] = useState<'MONTHLY' | 'RESCUE' | null>(null);

  const question = questions[currentQuestion];
  const progress = Math.round(((currentQuestion + 1) / questions.length) * 100);

  const getRecommendation = (values: Array<'A' | 'B' | 'C' | 'D'>): 'MONTHLY' | 'RESCUE' => {
    const counts = values.reduce<Record<string, number>>((acc, val) => {
      acc[val] = (acc[val] || 0) + 1;
      return acc;
    }, {});

    const scoreAB = (counts.A || 0) + (counts.B || 0);
    const scoreCD = (counts.C || 0) + (counts.D || 0);

    return scoreAB >= scoreCD ? 'MONTHLY' : 'RESCUE';
  };

  const handleAnswer = (value: 'A' | 'B' | 'C' | 'D') => {
    const nextAnswers = [...answers, value];
    setAnswers(nextAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      return;
    }

    setResult(getRecommendation(nextAnswers));
  };

  const restart = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-brand-cream/40 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="surface-card min-h-[530px] p-6 sm:p-10">
          {!result ? (
            <section className="animate-fade-up">
              <div className="mb-8">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <p className="font-bold uppercase tracking-widest text-brand-amber">
                    Question {currentQuestion + 1} of {questions.length}
                  </p>
                  <p className="text-brand-charcoal">{progress}%</p>
                </div>
                <div className="h-2 rounded-full bg-amber-100">
                  <div className="h-full rounded-full bg-brand-amber transition-all" style={{ width: `${progress}%` }} />
                </div>
              </div>

              <h1 className="text-2xl font-bold leading-tight text-brand-navy sm:text-3xl">{question.question}</h1>

              <div className="mt-6 space-y-3">
                {question.options.map((option, idx) => (
                  <button
                    key={`${option.value}-${idx}`}
                    type="button"
                    onClick={() => handleAnswer(option.value)}
                    className="group w-full rounded-xl border-2 border-amber-100 bg-white p-4 text-left transition hover:border-brand-amber hover:bg-amber-50"
                  >
                    <span className="font-medium text-brand-charcoal group-hover:text-brand-navy">{option.label}</span>
                  </button>
                ))}
              </div>
            </section>
          ) : (
            <section className="animate-scale-in my-auto space-y-7 text-center">
              <p className="mx-auto inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-700">
                Strategy ready
              </p>
              <h2 className="text-3xl font-bold text-brand-navy">Your best-fit plan is ready</h2>
              <p className="mx-auto max-w-lg text-brand-charcoal">
                Based on your answers, we picked the fastest path to consistent marketing.
              </p>

              {result === 'MONTHLY' ? (
                <article className="rounded-2xl border border-brand-amber/20 bg-brand-cream/50 p-6 text-left">
                  <h3 className="text-xl font-bold text-brand-navy">Recommendation: Monthly Content Machine</h3>
                  <p className="mt-2 text-sm text-brand-charcoal">
                    You&apos;re ready for long-term consistency, regular engagement, and a reliable monthly system.
                  </p>
                  <Link
                    href="/pricing"
                    className="mt-4 inline-block rounded-full bg-brand-terracotta px-6 py-3 text-sm font-bold text-white transition hover:bg-opacity-90"
                  >
                    Start Monthly Plan
                  </Link>
                </article>
              ) : (
                <article className="rounded-2xl border border-brand-amber/20 bg-brand-cream/50 p-6 text-left">
                  <h3 className="text-xl font-bold text-brand-navy">Recommendation: Content Rescue Kit</h3>
                  <p className="mt-2 text-sm text-brand-charcoal">
                    You need momentum now. The Rescue Kit gives you a full month of content to get unstuck quickly.
                  </p>
                  <Link
                    href="/pricing"
                    className="mt-4 inline-block rounded-full bg-brand-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-charcoal"
                  >
                    Get Rescue Kit
                  </Link>
                </article>
              )}

              <div className="flex flex-col justify-center gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={restart}
                  className="rounded-full border border-amber-200 px-5 py-2.5 text-sm font-semibold text-brand-charcoal hover:bg-amber-50"
                >
                  Retake quiz
                </button>
                <Link href="/pricing" className="rounded-full px-5 py-2.5 text-sm font-semibold text-brand-navy hover:underline">
                  View all plans
                </Link>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
