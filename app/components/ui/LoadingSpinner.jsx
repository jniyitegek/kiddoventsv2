// app/components/ui/LoadingSpinner.jsx
'use client';

export default function LoadingSpinner({ size = 'medium', text = '' }) {
  const sizeMap = {
    small: 'w-6 h-6 border-2',
    medium: 'w-10 h-10 border-4',
    large: 'w-16 h-16 border-4',
  };
  const textSizeMap = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg',
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-3 p-4">
      <div 
        className={`rounded-full border-gray-200 border-t-teal-400 animate-spin ${sizeMap[size]}`}
      ></div>
      {text && <p className={`text-gray-600 font-semibold ${textSizeMap[size]}`}>{text}</p>}
    </div>
  );
}