'use client';

/* eslint-disable @next/next/no-img-element */

interface GalleryUploaderProps {
  label: string;
  urls: string[];
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemove: (index: number) => void;
  disabled?: boolean;
}

export default function GalleryUploader({
  label,
  urls,
  onUpload,
  onRemove,
  disabled = false,
}: GalleryUploaderProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type="file"
        accept="image/*"
        multiple
        onChange={onUpload}
        disabled={disabled}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {urls.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {urls.map((url, i) => (
            <div key={i} className="relative">
              <img src={url} alt={`Gallery ${i + 1}`} className="h-20 w-20 object-cover rounded" />
              <button
                type="button"
                onClick={() => onRemove(i)}
                className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs hover:bg-red-600"
              >
                x
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
