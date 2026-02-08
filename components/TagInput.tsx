'use client';

import { useState } from 'react';

interface TagInputProps {
  label: string;
  tags: string[];
  onAdd: (tag: string) => void;
  onRemove: (index: number) => void;
  placeholder?: string;
  colorScheme?: 'blue' | 'purple';
}

const COLOR_SCHEMES = {
  blue: {
    tag: 'bg-blue-100 text-blue-800',
    remove: 'text-blue-600 hover:text-blue-900',
  },
  purple: {
    tag: 'bg-purple-100 text-purple-800',
    remove: 'text-purple-600 hover:text-purple-900',
  },
};

export default function TagInput({
  label,
  tags,
  onAdd,
  onRemove,
  placeholder = '',
  colorScheme = 'blue',
}: TagInputProps) {
  const [input, setInput] = useState('');
  const colors = COLOR_SCHEMES[colorScheme];

  function handleAdd() {
    if (!input.trim()) return;
    onAdd(input.trim());
    setInput('');
  }

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleAdd();
            }
          }}
          placeholder={placeholder}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          추가
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, i) => (
          <span key={i} className={`px-3 py-1 ${colors.tag} rounded-full text-sm flex items-center gap-2`}>
            {tag}
            <button type="button" onClick={() => onRemove(i)} className={colors.remove}>
              x
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
