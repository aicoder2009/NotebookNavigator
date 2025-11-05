'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';

interface WelcomeProps {
  onStart: () => void;
  onContinue?: () => void;
  hasSavedSession: boolean;
}

export default function Welcome({ onStart, onContinue, hasSavedSession }: WelcomeProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full text-center"
      >
        {/* Icon/Logo */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="mb-8 inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-700 rounded-3xl shadow-2xl"
        >
          <svg
            className="w-14 h-14 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-4"
        >
          Find Your Perfect Laptop
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-xl mx-auto"
        >
          Answer a few simple questions and let our AI-powered assistant recommend the best laptop for your needs.
        </motion.p>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="grid md:grid-cols-3 gap-6 mb-10 text-left"
        >
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Personalized
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Recommendations tailored to your specific needs and budget
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
            <div className="text-3xl mb-3">🤖</div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
              AI-Powered
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Powered by Claude AI for intelligent analysis
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Quick & Easy</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Takes just 2-3 minutes to complete the questionnaire
            </p>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button size="lg" onClick={onStart} className="w-full sm:w-auto min-w-[200px]">
            Start Finding
          </Button>
          {hasSavedSession && onContinue && (
            <Button
              size="lg"
              variant="outline"
              onClick={onContinue}
              className="w-full sm:w-auto min-w-[200px]"
            >
              Continue Previous Session
            </Button>
          )}
        </motion.div>

        {/* Info */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-sm text-gray-500 dark:text-gray-500 mt-8"
        >
          Your answers are saved locally and never shared with third parties.
        </motion.p>
      </motion.div>
    </div>
  );
}
