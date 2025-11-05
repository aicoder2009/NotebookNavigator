'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Question, QuestionOption } from '@/lib/types';

interface QuestionCardProps {
  question: Question;
  value: string | string[] | number | undefined;
  onChange: (value: string | string[] | number) => void;
}

export default function QuestionCard({ question, value, onChange }: QuestionCardProps) {
  const [showHelp, setShowHelp] = useState(false);

  // Handle select type questions
  const handleSelectChange = (optionValue: string) => {
    onChange(optionValue);
  };

  // Handle multiselect type questions
  const handleMultiSelectChange = (optionValue: string) => {
    const currentValues = Array.isArray(value) ? value : [];

    if (currentValues.includes(optionValue)) {
      // Remove if already selected
      onChange(currentValues.filter((v) => v !== optionValue));
    } else {
      // Add if not selected
      onChange([...currentValues, optionValue]);
    }
  };

  // Handle range type questions
  const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(Number(e.target.value));
  };

  const isSelected = (optionValue: string): boolean => {
    if (question.type === 'multiselect') {
      return Array.isArray(value) && value.includes(optionValue);
    }
    return value === optionValue;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          {question.question}
        </h2>
        {question.helpText && (
          <button
            onClick={() => setShowHelp(!showHelp)}
            className="text-sm text-primary-600 dark:text-primary-400 hover:underline"
          >
            {showHelp ? '▼ Hide help' : '▶ Show help'}
          </button>
        )}
        {showHelp && question.helpText && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="text-sm text-gray-600 dark:text-gray-400 mt-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg"
          >
            {question.helpText}
          </motion.p>
        )}
      </div>

      <div className="space-y-3">
        {question.type === 'select' || question.type === 'multiselect' ? (
          question.options?.map((option: QuestionOption) => {
            const selected = isSelected(option.value);
            return (
              <motion.button
                key={option.value}
                onClick={() =>
                  question.type === 'multiselect'
                    ? handleMultiSelectChange(option.value)
                    : handleSelectChange(option.value)
                }
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                  selected
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 shadow-md'
                    : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-sm'
                }`}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex-shrink-0 w-5 h-5 rounded-full border-2 mt-0.5 transition-all ${
                      selected
                        ? 'border-primary-500 bg-primary-500'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    {selected && (
                      <svg className="w-full h-full text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 dark:text-gray-100">
                      {option.label}
                    </div>
                    {option.description && (
                      <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {option.description}
                      </div>
                    )}
                  </div>
                </div>
              </motion.button>
            );
          })
        ) : question.type === 'range' ? (
          <div className="space-y-4">
            <input
              type="range"
              min={question.min}
              max={question.max}
              step={question.step || 1}
              value={typeof value === 'number' ? value : question.min}
              onChange={handleRangeChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
            <div className="text-center text-lg font-semibold text-primary-600 dark:text-primary-400">
              {value} {question.unit}
            </div>
          </div>
        ) : (
          <input
            type="text"
            value={typeof value === 'string' ? value : ''}
            onChange={(e) => onChange(e.target.value)}
            className="w-full p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:border-primary-500 focus:outline-none dark:bg-gray-800 dark:text-gray-100"
            placeholder="Enter your answer..."
          />
        )}
      </div>
    </motion.div>
  );
}
