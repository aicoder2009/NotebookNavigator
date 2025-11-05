'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Button from '@/components/Button';
import { Laptop } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import laptopsDataRaw from '@/data/laptops.json';

const laptopsData = laptopsDataRaw as Laptop[];

function ComparePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [laptops, setLaptops] = useState<Laptop[]>([]);

  useEffect(() => {
    const laptopIds = searchParams.get('laptops')?.split(',') || [];
    const selectedLaptops = laptopIds
      .map((id) => laptopsData.find((l) => l.id === id))
      .filter((l): l is Laptop => l !== undefined);

    if (selectedLaptops.length < 2) {
      router.push('/results');
      return;
    }

    setLaptops(selectedLaptops);
  }, [searchParams, router]);

  if (laptops.length < 2) {
    return null;
  }

  const specs = [
    { label: 'Price', key: 'price', format: (l: Laptop) => formatPrice(l.price, l.currency) },
    { label: 'Processor', key: 'processor' },
    { label: 'RAM', key: 'ram', format: (l: Laptop) => `${l.ram} GB` },
    { label: 'Storage', key: 'storage', format: (l: Laptop) => `${l.storage} GB ${l.storageType}` },
    { label: 'GPU', key: 'gpu', format: (l: Laptop) => l.gpu || 'Integrated' },
    { label: 'Screen Size', key: 'screenSize', format: (l: Laptop) => `${l.screenSize}"` },
    { label: 'Resolution', key: 'resolution' },
    { label: 'Refresh Rate', key: 'refreshRate', format: (l: Laptop) => l.refreshRate ? `${l.refreshRate} Hz` : 'Standard' },
    { label: 'Operating System', key: 'os' },
    { label: 'Weight', key: 'weight', format: (l: Laptop) => `${l.weight} kg` },
    { label: 'Battery Life', key: 'batteryLife', format: (l: Laptop) => `${l.batteryLife} hours` },
    { label: 'Touchscreen', key: 'touchscreen', format: (l: Laptop) => l.touchscreen ? 'Yes' : 'No' },
    { label: 'Fingerprint Reader', key: 'fingerprint', format: (l: Laptop) => l.fingerprint ? 'Yes' : 'No' },
    { label: 'Backlit Keyboard', key: 'backlit_keyboard', format: (l: Laptop) => l.backlit_keyboard ? 'Yes' : 'No' },
    { label: 'Upgradable RAM', key: 'upgradableRam', format: (l: Laptop) => l.upgradableRam ? 'Yes' : 'No' },
    { label: 'Upgradable Storage', key: 'upgradableStorage', format: (l: Laptop) => l.upgradableStorage ? 'Yes' : 'No' },
    { label: 'WiFi', key: 'wifi' },
    { label: 'Year', key: 'year' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => router.back()}
            className="text-primary-600 dark:text-primary-400 hover:underline mb-4 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Results
          </button>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100">
            Compare Laptops
          </h1>
        </motion.div>

        {/* Comparison Table */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-900/50">
                  <th className="sticky left-0 bg-gray-50 dark:bg-gray-900/50 px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-gray-100 min-w-[150px]">
                    Feature
                  </th>
                  {laptops.map((laptop) => (
                    <th
                      key={laptop.id}
                      className="px-6 py-4 text-left min-w-[250px]"
                    >
                      <div className="font-bold text-gray-900 dark:text-gray-100">
                        {laptop.brand}
                      </div>
                      <div className="text-sm font-normal text-gray-600 dark:text-gray-400 mt-1">
                        {laptop.model}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {specs.map((spec, index) => (
                  <motion.tr
                    key={spec.key}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.02 }}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/30"
                  >
                    <td className="sticky left-0 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/30 px-6 py-4 text-sm font-medium text-gray-900 dark:text-gray-100">
                      {spec.label}
                    </td>
                    {laptops.map((laptop) => (
                      <td
                        key={laptop.id}
                        className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300"
                      >
                        {spec.format
                          ? spec.format(laptop)
                          : (laptop as any)[spec.key] || 'N/A'}
                      </td>
                    ))}
                  </motion.tr>
                ))}

                {/* Ports - special row */}
                <motion.tr
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: specs.length * 0.02 }}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700/30"
                >
                  <td className="sticky left-0 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/30 px-6 py-4 text-sm font-medium text-gray-900 dark:text-gray-100">
                    Ports
                  </td>
                  {laptops.map((laptop) => (
                    <td key={laptop.id} className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {laptop.ports.map((port, idx) => (
                          <span
                            key={idx}
                            className="inline-block px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs text-gray-700 dark:text-gray-300"
                          >
                            {port}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </motion.tr>

                {/* Purchase links */}
                <motion.tr
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: (specs.length + 1) * 0.02 }}
                  className="bg-gray-50 dark:bg-gray-900/50"
                >
                  <td className="sticky left-0 bg-gray-50 dark:bg-gray-900/50 px-6 py-4 text-sm font-medium text-gray-900 dark:text-gray-100">
                    Purchase
                  </td>
                  {laptops.map((laptop) => (
                    <td key={laptop.id} className="px-6 py-4">
                      {laptop.purchaseUrl ? (
                        <a
                          href={laptop.purchaseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition-colors"
                        >
                          View Product →
                        </a>
                      ) : (
                        <span className="text-gray-400 dark:text-gray-500 text-sm">
                          Not available
                        </span>
                      )}
                    </td>
                  ))}
                </motion.tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom actions */}
        <div className="mt-8 flex justify-center gap-4">
          <Button variant="outline" onClick={() => router.back()}>
            Back to Results
          </Button>
          <Button onClick={() => router.push('/')}>
            Start New Search
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-lg text-gray-600 dark:text-gray-400">Loading comparison...</div>
      </div>
    }>
      <ComparePageContent />
    </Suspense>
  );
}
