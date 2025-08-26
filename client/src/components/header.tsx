import { Bell, User } from "lucide-react";
import { useState } from "react";
import { useNotifications } from "@/contexts/NotificationContext";
import NotificationPanel from "@/components/notification-panel";
import type { User as UserType } from "@shared/schema";

interface HeaderProps {
  user?: UserType;
  currentTime: Date;
}

export default function Header({ user, currentTime }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const { unreadCount } = useNotifications();
  
  const timeString = currentTime.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  });
  
  const dateString = currentTime.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <header className="bg-primary-700 text-white p-4 pb-6" data-testid="header">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center overflow-hidden">
            {user?.picture ? (
              <img 
                src={user.picture} 
                alt={user.name}
                className="w-full h-full object-cover"
                data-testid="user-picture"
              />
            ) : (
              <User className="text-white w-5 h-5" data-testid="user-avatar" />
            )}
          </div>
          <div>
            <p className="font-semibold" data-testid="user-name">
              {user?.name || "Loading..."}
            </p>
            <p className="text-primary-100 text-sm" data-testid="user-id">
              ID: {user?.pilotId || "---"}
            </p>
          </div>
        </div>
        <div className="relative">
          <button 
            className="p-2 hover:bg-primary-600 rounded-lg transition-colors relative" 
            onClick={() => setShowNotifications(!showNotifications)}
            data-testid="button-notifications"
          >
            <Bell className="text-lg w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            )}
          </button>
          
          <NotificationPanel 
            isOpen={showNotifications} 
            onClose={() => setShowNotifications(false)} 
          />
        </div>
      </div>
      
      <div className="text-center">
        <p className="text-2xl font-bold" data-testid="text-current-time">
          {timeString}
        </p>
        <p className="text-primary-100" data-testid="text-current-date">
          {dateString}
        </p>
      </div>
    </header>
  );
}
