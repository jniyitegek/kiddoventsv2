// app/components/ui/NotificationContainer.jsx
'use client';

import Notification from './Notification';
import { useNotification } from '@/lib/hooks/useNotification';

export default function NotificationContainer() {
  const { notifications, removeNotification } = useNotification();

  return (
    // Fixed container for all notifications to stack neatly
    <div className="fixed top-5 right-5 z-[1000] space-y-3 pointer-events-none">
      {notifications.map((notification) => (
        <Notification
          key={notification.id}
          message={notification.message}
          type={notification.type}
          onClose={() => removeNotification(notification.id)}
        />
      ))}
    </div>
  );
}