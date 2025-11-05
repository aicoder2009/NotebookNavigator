'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Laptop, LaptopRecommendation } from '@/lib/types';
import { formatPrice, formatWeight } from '@/lib/utils';

interface LaptopCardProps {
  recommendation: LaptopRecommendation;
  onSelect?: (laptop: Laptop) => void;
  isSelected?: boolean;
}

export default function LaptopCard({ recommendation, onSelect, isSelected }: LaptopCardProps) {
  const [expanded, setExpanded] = useState(false);
  const { laptop, matchScore, reasoning, pros, cons } = recommendation;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border-2 transition-all ${
        isSelected ? 'border-primary-500' : 'border-transparent'
      }`}
    >
      {/* Header */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              {laptop.brand} {laptop.model}
            </h3>
            <p className="text-2xl font-bold text-primary-600 dark:text-primary-400 mt-1">
              {formatPrice(laptop.price, laptop.currency)}
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 rounded-full">
              <span className="text-sm font-semibold text-primary-700 dark:text-primary-300">
                {matchScore}% Match
              </span>
            </div>
            {onSelect && (
              <button
                onClick={() => onSelect(laptop)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  isSelected
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {isSelected ? 'Selected' : 'Compare'}
              </button>
            )}
          </div>
        </div>

        {/* Key specs */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
            <div className="text-xs text-gray-500 dark:text-gray-400">Processor</div>
            <div className="font-semibold text-gray-900 dark:text-gray-100 text-sm mt-1">
              {laptop.processor}
            </div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
            <div className="text-xs text-gray-500 dark:text-gray-400">RAM / Storage</div>
            <div className="font-semibold text-gray-900 dark:text-gray-100 text-sm mt-1">
              {laptop.ram}GB / {laptop.storage}GB {laptop.storageType}
            </div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
            <div className="text-xs text-gray-500 dark:text-gray-400">Display</div>
            <div className="font-semibold text-gray-900 dark:text-gray-100 text-sm mt-1">
              {laptop.screenSize}" {laptop.resolution}
            </div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
            <div className="text-xs text-gray-500 dark:text-gray-400">Weight</div>
            <div className="font-semibold text-gray-900 dark:text-gray-100 text-sm mt-1">
              {laptop.weight} kg
            </div>
          </div>
        </div>

        {/* Reasoning */}
        <div className="mb-4">
          <p className="text-sm text-gray-700 dark:text-gray-300">{reasoning}</p>
        </div>

        {/* Pros and Cons */}
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <h4 className="text-sm font-semibold text-green-700 dark:text-green-400 mb-2">
              ✓ Pros
            </h4>
            <ul className="space-y-1">
              {pros.slice(0, expanded ? undefined : 2).map((pro, index) => (
                <li key={index} className="text-sm text-gray-600 dark:text-gray-400">
                  • {pro}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-orange-700 dark:text-orange-400 mb-2">
              ✗ Cons
            </h4>
            <ul className="space-y-1">
              {cons.slice(0, expanded ? undefined : 2).map((con, index) => (
                <li key={index} className="text-sm text-gray-600 dark:text-gray-400">
                  • {con}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Expand/Collapse button */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full text-center text-sm text-primary-600 dark:text-primary-400 hover:underline font-medium"
        >
          {expanded ? '▲ Show less' : '▼ Show more details'}
        </button>
      </div>

      {/* Expanded details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50"
          >
            <div className="p-6 space-y-4">
              {/* Full specs */}
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  Full Specifications
                </h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">OS:</span>
                    <span className="ml-2 text-gray-900 dark:text-gray-100">{laptop.os}</span>
                  </div>
                  {laptop.gpu && (
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">GPU:</span>
                      <span className="ml-2 text-gray-900 dark:text-gray-100">{laptop.gpu}</span>
                    </div>
                  )}
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Battery:</span>
                    <span className="ml-2 text-gray-900 dark:text-gray-100">
                      {laptop.batteryLife} hours
                    </span>
                  </div>
                  {laptop.refreshRate && (
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Refresh Rate:</span>
                      <span className="ml-2 text-gray-900 dark:text-gray-100">
                        {laptop.refreshRate}Hz
                      </span>
                    </div>
                  )}
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Wifi:</span>
                    <span className="ml-2 text-gray-900 dark:text-gray-100">{laptop.wifi}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Year:</span>
                    <span className="ml-2 text-gray-900 dark:text-gray-100">{laptop.year}</span>
                  </div>
                </div>
              </div>

              {/* Ports */}
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Ports</h4>
                <div className="flex flex-wrap gap-2">
                  {laptop.ports.map((port, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-xs text-gray-700 dark:text-gray-300"
                    >
                      {port}
                    </span>
                  ))}
                </div>
              </div>

              {/* Upgradeability */}
              {(laptop.upgradableRam || laptop.upgradableStorage) && (
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    Upgradeability
                  </h4>
                  <div className="flex gap-2">
                    {laptop.upgradableRam && (
                      <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded text-xs">
                        RAM Upgradable
                      </span>
                    )}
                    {laptop.upgradableStorage && (
                      <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded text-xs">
                        Storage Upgradable
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Purchase link */}
              {laptop.purchaseUrl && (
                <a
                  href={laptop.purchaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  View Product Page →
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
