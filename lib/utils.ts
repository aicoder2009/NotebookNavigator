import { UserAnswers } from './types';

// LocalStorage keys
const STORAGE_KEY = 'notebook_navigator_answers';
const SESSION_KEY = 'notebook_navigator_session';

// Save user answers to localStorage
export const saveAnswers = (answers: UserAnswers): void => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
      localStorage.setItem(SESSION_KEY, new Date().toISOString());
    } catch (error) {
      console.error('Failed to save answers to localStorage:', error);
    }
  }
};

// Load user answers from localStorage
export const loadAnswers = (): UserAnswers | null => {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load answers from localStorage:', error);
    }
  }
  return null;
};

// Clear saved answers
export const clearAnswers = (): void => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(SESSION_KEY);
    } catch (error) {
      console.error('Failed to clear answers from localStorage:', error);
    }
  }
};

// Check if there's a saved session (within last 24 hours)
export const hasSavedSession = (): boolean => {
  if (typeof window !== 'undefined') {
    try {
      const sessionTime = localStorage.getItem(SESSION_KEY);
      if (sessionTime) {
        const savedDate = new Date(sessionTime);
        const now = new Date();
        const hoursDiff = (now.getTime() - savedDate.getTime()) / (1000 * 60 * 60);
        return hoursDiff < 24;
      }
    } catch (error) {
      console.error('Failed to check saved session:', error);
    }
  }
  return false;
};

// Format price
export const formatPrice = (price: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

// Format weight
export const formatWeight = (weight: number): string => {
  return `${weight.toFixed(2)} kg (${(weight * 2.20462).toFixed(2)} lbs)`;
};

// Get progress percentage
export const getProgress = (currentStep: number, totalSteps: number): number => {
  return Math.round(((currentStep + 1) / totalSteps) * 100);
};

// Validate answers
export const validateAnswers = (answers: UserAnswers, requiredQuestionIds: string[]): boolean => {
  return requiredQuestionIds.every(id => {
    const answer = answers[id];
    if (Array.isArray(answer)) {
      return answer.length > 0;
    }
    return answer !== undefined && answer !== null && answer !== '';
  });
};
