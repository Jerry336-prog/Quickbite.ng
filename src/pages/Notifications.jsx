import NotificationCard from '../components/NotificationCard';

const Notifications = () => {
  const notifications = [
    { id: 1, title: 'Order Arriving Soon!', message: 'Your driver is 5 minutes away. Get ready!', time: '10 mins ago', type: 'order', isRead: false },
    { id: 2, title: 'Weekend Promo 🍕', message: 'Get 20% off all pizzas this weekend with code PIZZA20.', time: '2 hours ago', type: 'promo', isRead: false },
    { id: 3, title: 'Order Delivered', message: 'Your order #ORD-839155 has been successfully delivered. Enjoy your meal!', time: 'Yesterday', type: 'order', isRead: true },
    { id: 4, title: 'System Update', message: 'We will be undergoing brief maintenance tonight at 2 AM.', time: 'Oct 15', type: 'system', isRead: true },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
        <button className="text-sm font-medium text-primary-600 hover:text-primary-700">Mark all as read</button>
      </div>

      <div className="space-y-4">
        {notifications.map(notification => (
          <NotificationCard key={notification.id} notification={notification} />
        ))}
      </div>
    </div>
  );
};

export default Notifications;
