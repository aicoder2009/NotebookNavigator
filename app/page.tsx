'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import Welcome from '@/components/Welcome';
import QuestionCard from '@/components/QuestionCard';
import ProgressBar from '@/components/ProgressBar';
import Button from '@/components/Button';
import { questions } from '@/lib/questions';
import { UserAnswers } from '@/lib/types';
import { saveAnswers, loadAnswers, clearAnswers, hasSavedSession } from '@/lib/utils';

type ViewMode = 'welcome' | 'questionnaire';

export default function Home() {
  const router = useRouter();
  const [viewMode, setViewMode] = useState<ViewMode>('welcome');
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [savedSession, setSavedSession] = useState(false);

  // Check for saved session on mount
  useEffect(() => {
    setSavedSession(hasSavedSession());
  }, []);

  // Save answers to localStorage whenever they change
  useEffect(() => {
    if (viewMode === 'questionnaire') {
      saveAnswers(answers);
    }
  }, [answers, viewMode]);

  const handleStart = () => {
    clearAnswers();
    setAnswers({});
    setCurrentStep(0);
    setViewMode('questionnaire');
  };

  const handleContinue = () => {
    const saved = loadAnswers();
    if (saved) {
      setAnswers(saved);
      // Find the first unanswered question
      const firstUnanswered = questions.findIndex((q) => !saved[q.id]);
      setCurrentStep(firstUnanswered >= 0 ? firstUnanswered : questions.length - 1);
    }
    setViewMode('questionnaire');
  };

  const handleAnswerChange = (value: string | string[] | number) => {
    const currentQuestion = questions[currentStep];
    setAnswers({
      ...answers,
      [currentQuestion.id]: value,
    });
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // All questions answered, navigate to results
      router.push('/results');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      setViewMode('welcome');
    }
  };

  const currentQuestion = questions[currentStep];
  const currentAnswer = answers[currentQuestion?.id];

  // Check if current question is answered
  const isAnswered = () => {
    if (!currentQuestion) return false;

    const answer = currentAnswer;
    if (Array.isArray(answer)) {
      return answer.length > 0;
    }
    return answer !== undefined && answer !== null && answer !== '';
  };

  if (viewMode === 'welcome') {
    return (
      <Welcome
        onStart={handleStart}
        onContinue={savedSession ? handleContinue : undefined}
        hasSavedSession={savedSession}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-3xl mx-auto px-4 py-8 md:py-16">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => setViewMode('welcome')}
            className="text-primary-600 dark:text-primary-400 hover:underline mb-4 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
          <ProgressBar current={currentStep} total={questions.length} />
        </div>

        {/* Question Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8 mb-6">
          <AnimatePresence mode="wait">
            <QuestionCard
              key={currentQuestion.id}
              question={currentQuestion}
              value={currentAnswer}
              onChange={handleAnswerChange}
            />
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center gap-4">
          <Button
            variant="outline"
            onClick={handleBack}
            className="flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </Button>

          <div className="flex-1 text-center text-sm text-gray-500 dark:text-gray-400">
            {!isAnswered() && currentQuestion.required && (
              <span>Please select an option to continue</span>
            )}
          </div>

          <Button
            onClick={handleNext}
            disabled={currentQuestion.required && !isAnswered()}
            className="flex items-center gap-2"
          >
            {currentStep === questions.length - 1 ? 'Get Results' : 'Next'}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Button>
        </div>

        {/* Progress indicator */}
        <div className="mt-8 flex justify-center gap-2">
          {questions.map((_, index) => (
            <div
              key={index}
              className={`h-1.5 rounded-full transition-all ${
                index === currentStep
                  ? 'w-8 bg-primary-600'
                  : index < currentStep
                  ? 'w-1.5 bg-primary-400'
                  : 'w-1.5 bg-gray-300 dark:bg-gray-600'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
