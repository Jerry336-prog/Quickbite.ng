import { Bell, CheckCircle, Tag, Truck } from 'lucide-react';

const NotificationCard = ({ notification }) => {
  const getIcon = () => {
    switch (notification.type) {
      case 'order': return <Truck size={20} className="text-primary-500" />;
      case 'promo': return <Tag size={20} className="text-green-500" />;
      case 'system': return <Bell size={20} className="text-blue-500" />;
      default: return <Bell size={20} className="text-gray-500" />;
    }
  };

  const getBgColor = () => {
    switch (notification.type) {
      case 'order': return 'bg-primary-50';
      case 'promo': return 'bg-green-50';
      case 'system': return 'bg-blue-50';
      default: return 'bg-gray-50';
    }
  };

  return (
    <div className={`p-4 rounded-xl border transition-colors ${
      notification.isRead ? 'bg-white border-gray-100' : 'bg-primary-50/30 border-primary-100'
    }`}>
      <div className="flex gap-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${getBgColor()}`}>
          {getIcon()}
        </div>
        
        <div className="flex-1">
          <div className="flex justify-between items-start mb-1">
            <h4 className={`font-medium ${notification.isRead ? 'text-gray-900' : 'text-primary-900'}`}>
              {notification.title}
            </h4>
            <span className="text-xs text-gray-400">{notification.time}</span>
          </div>
          <p className="text-sm text-gray-500">{notification.message}</p>
        </div>
        
        {!notification.isRead && (
          <div className="w-2.5 h-2.5 bg-primary-500 rounded-full shrink-0 mt-1.5"></div>
        )}
      </div>
    </div>
  );
};

export default NotificationCard;
