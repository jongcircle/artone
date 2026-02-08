'use client';

/* eslint-disable @next/next/no-img-element */

interface ImageUploaderProps {
  label: string;
  currentUrl: string;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  previewHeight?: string;
  previewAlt?: string;
}

export default function ImageUploader({
  label,
  currentUrl,
  onUpload,
  disabled = false,
  previewHeight = 'h-32',
  previewAlt = 'Preview',
}: ImageUploaderProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type="file"
        accept="image/*"
        onChange={onUpload}
        disabled={disabled}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {currentUrl && (
        <img src={currentUrl} alt={previewAlt} className={`mt-2 ${previewHeight} object-cover rounded`} />
      )}
    </div>
  );
}
