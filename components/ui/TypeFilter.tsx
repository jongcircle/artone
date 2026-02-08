'use client';

import type { EventType } from '@/lib/types';

interface TypeFilterOption {
  value: EventType | '';
  label: string;
  activeClass: string;
  inactiveClass: string;
}

interface TypeFilterProps {
  value: EventType | '';
  onChange: (value: EventType | '') => void;
  options?: TypeFilterOption[];
}

const DEFAULT_OPTIONS: TypeFilterOption[] = [
  {
    value: '',
    label: '전체',
    activeClass: 'bg-gray-900 text-white',
    inactiveClass: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
  },
  {
    value: 'exhibition',
    label: '전시',
    activeClass: 'bg-pink-600 text-white',
    inactiveClass: 'bg-pink-100 text-pink-800 hover:bg-pink-200',
  },
  {
    value: 'classic_concert',
    label: '클래식',
    activeClass: 'bg-indigo-600 text-white',
    inactiveClass: 'bg-indigo-100 text-indigo-800 hover:bg-indigo-200',
  },
  {
    value: 'opera',
    label: '오페라',
    activeClass: 'bg-purple-600 text-white',
    inactiveClass: 'bg-purple-100 text-purple-800 hover:bg-purple-200',
  },
  {
    value: 'musical',
    label: '뮤지컬',
    activeClass: 'bg-yellow-600 text-white',
    inactiveClass: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200',
  },
];

export default function TypeFilter({
  value,
  onChange,
  options = DEFAULT_OPTIONS,
}: TypeFilterProps) {
  return (
    <div className="flex gap-2 flex-wrap">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            value === option.value ? option.activeClass : option.inactiveClass
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
