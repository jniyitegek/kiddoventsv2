'use client';

export default function EmptyState({ 
  icon = '🎪',
  title = 'No items found',
  message = 'There are no items to display at the moment.',
  action
}) {
  return (
    <div className="text-center p-8 bg-gray-50 rounded-xl shadow-inner border border-gray-200 space-y-4">
      <div className="text-6xl text-gray-400 empty-state-icon flex justify-center">{icon}</div>
      <h3 className="font-['Fredoka_One'] text-2xl text-gray-700 m-0">
        {title}
      </h3>
      <p className="text-gray-500 max-w-md mx-auto leading-relaxed">
        {message}
      </p>
      {action && (
        <div className="empty-state-action pt-4">
          {action}
        </div>
      )}
    </div>
  );
}