'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Loading from '@/components/Loading';
import LaptopCard from '@/components/LaptopCard';
import Button from '@/components/Button';
import { AnalysisResponse, Laptop } from '@/lib/types';
import { loadAnswers } from '@/lib/utils';

export default function ResultsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<AnalysisResponse | null>(null);
  const [selectedLaptops, setSelectedLaptops] = useState<Laptop[]>([]);

  useEffect(() => {
    analyzeAnswers();
  }, []);

  const analyzeAnswers = async () => {
    try {
      setLoading(true);
      setError(null);

      // Load answers from localStorage
      const answers = loadAnswers();
      if (!answers) {
        router.push('/');
        return;
      }

      // Call the analyze API
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ answers }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.details || errorData.error || 'Failed to get recommendations');
      }

      const data: AnalysisResponse = await response.json();
      setResults(data);
    } catch (err: any) {
      console.error('Error analyzing answers:', err);
      setError(err.message || 'Failed to get recommendations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectLaptop = (laptop: Laptop) => {
    setSelectedLaptops((prev) => {
      const isSelected = prev.some((l) => l.id === laptop.id);
      if (isSelected) {
        return prev.filter((l) => l.id !== laptop.id);
      } else if (prev.length < 3) {
        return [...prev, laptop];
      }
      return prev;
    });
  };

  const handleCompare = () => {
    if (selectedLaptops.length >= 2) {
      const ids = selectedLaptops.map((l) => l.id).join(',');
      router.push(`/compare?laptops=${ids}`);
    }
  };

  const handleStartOver = () => {
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <Loading message="Analyzing your requirements with AI..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Oops! Something went wrong
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
          <div className="flex gap-4 justify-center">
            <Button onClick={analyzeAnswers}>Try Again</Button>
            <Button variant="outline" onClick={handleStartOver}>
              Start Over
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!results || results.recommendations.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
          <div className="text-6xl mb-4">🤔</div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            No recommendations found
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            We couldn't find any laptops matching your exact requirements. Try adjusting your criteria.
          </p>
          <Button onClick={handleStartOver}>Start Over</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Your Perfect Laptops
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6">
            {results.summary}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button variant="outline" onClick={handleStartOver}>
              Start Over
            </Button>
            {selectedLaptops.length >= 2 && (
              <Button onClick={handleCompare}>
                Compare Selected ({selectedLaptops.length})
              </Button>
            )}
          </div>
        </motion.div>

        {/* Selection hint */}
        {selectedLaptops.length > 0 && selectedLaptops.length < 2 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6 text-center"
          >
            <p className="text-sm text-blue-700 dark:text-blue-300">
              Select at least one more laptop to enable comparison
            </p>
          </motion.div>
        )}

        {/* Recommendations */}
        <div className="space-y-6 mb-12">
          {results.recommendations.map((recommendation, index) => (
            <motion.div
              key={recommendation.laptop.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <LaptopCard
                recommendation={recommendation}
                onSelect={handleSelectLaptop}
                isSelected={selectedLaptops.some((l) => l.id === recommendation.laptop.id)}
              />
            </motion.div>
          ))}
        </div>

        {/* Alternative considerations */}
        {results.alternativeConsiderations && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
              💡 Additional Considerations
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {results.alternativeConsiderations}
            </p>
          </motion.div>
        )}

        {/* Footer actions */}
        <div className="text-center">
          <Button size="lg" onClick={handleStartOver}>
            Find Another Laptop
          </Button>
        </div>
      </div>
    </div>
  );
}
