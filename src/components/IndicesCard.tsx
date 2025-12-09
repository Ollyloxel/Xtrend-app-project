import { useState, useRef, useEffect } from 'react';
import { Index } from '../types';

interface IndicesCardProps {
  data: Record<string, Index[]>;
}

export default function IndicesCard({ data }: IndicesCardProps) {
  const [activeRegion, setActiveRegion] = useState<string>('Commodities');
  const scrollRef = useRef<HTMLDivElement>(null);

  const regions = Object.keys(data);
  const activeIndices = data[activeRegion];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
    }
  }, [activeRegion]);

  return (
    <div className="mx-5 mb-6 bg-white rounded-3xl shadow-lg p-5">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Indices</h2>

      <div className="bg-gray-100 rounded-full p-1 flex gap-1 mb-5">
        {regions.map((region) => (
          <button
            key={region}
            onClick={() => setActiveRegion(region)}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
              activeRegion === region
                ? 'bg-white text-gray-900 shadow-md'
                : 'text-gray-600'
            }`}
          >
            {region}
          </button>
        ))}
      </div>

      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {activeIndices.map((index) => (
          <div
            key={index.id}
            className="flex-shrink-0 w-44 snap-center"
          >
            <div className="relative pl-3">
              <div
                className="absolute left-0 top-0 bottom-0 w-1 rounded-full"
                style={{ backgroundColor: index.color }}
              />
              <div className="text-xs text-gray-600 mb-2">{index.name}</div>
              <div className="bg-blue-50 rounded-2xl px-3 py-2 inline-block mb-2">
                <div className="text-lg font-bold text-gray-900">
                  {index.price}
                </div>
              </div>
              <div
                className={`text-sm font-medium ${
                  index.isPositive ? 'text-blue-600' : 'text-red-500'
                }`}
              >
                {index.change}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
