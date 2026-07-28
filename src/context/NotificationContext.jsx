import { createContext, useState, useContext } from 'react';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New appointment scheduled', desc: 'Ali Hasan – 5 minutes ago', icon: '📅', color: '#dbeafe' },
    { id: 2, title: 'Prescription refill requested', desc: 'RX-2484 – Hani Hasan – 1 hour ago', icon: '💊', color: '#dcfce7' },
    { id: 3, title: 'Lab results available', desc: 'Yusuf Ali – Yesterday', icon: '✅', color: '#f3f4f6' }
  ]);

  const addNotification = (notif) => {
    setNotifications([notif, ...notifications]);
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, clearNotifications, unreadCount: notifications.length }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => useContext(NotificationContext);
