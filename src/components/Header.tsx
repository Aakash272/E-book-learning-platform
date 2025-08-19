import React, { useState, useEffect } from 'react';
import { BookOpen, Menu, X, Bell, BookMarked, Crown } from 'lucide-react';
import { currentUser, mockNotifications } from '../data';

interface HeaderProps {
  onNavigate: (section: string) => void;
  onProfileClick: () => void;
  onSubscribe: () => void;
}

export function Header({ onNavigate, onProfileClick, onSubscribe }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);

  const navigation = [
    { name: 'Home', href: '#', section: 'home' },
    { name: 'Book Store', href: '#store', section: 'store' },
    { name: 'Sell Books', href: '#sell', section: 'sell' },
    { name: 'Forum', href: '#forum', section: 'forum' },
    { name: 'Reading Goals', href: '#goals', section: 'goals' },
    { name: 'Contact', href: '#contact', section: 'contact' }
  ];

  const handleClick = (section: string) => {
    onNavigate(section);
    setIsMenuOpen(false);
    setShowNotifications(false);
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, isRead: true } 
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, isRead: true }))
    );
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <BookOpen className="h-8 w-8 text-indigo-600" />
            <h1 className="text-2xl font-bold text-gray-900">eBook Learning Platform</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => handleClick(item.section)}
                className="text-gray-600 hover:text-indigo-600 px-3 py-2 text-sm font-medium"
              >
                {item.name}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {currentUser.subscriptionStatus === 'free' && (
              <button
                onClick={onSubscribe}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700"
              >
                <Crown className="h-4 w-4 mr-2" />
                Go Premium
              </button>
            )}
            
            <span className="text-sm text-gray-600">
              Downloads: {currentUser.downloadedBooks}/2 free
            </span>
            
            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setIsMenuOpen(false);
                }}
                className="relative p-1 rounded-full text-gray-600 hover:text-indigo-600 focus:outline-none"
              >
                <Bell className="h-6 w-6" />
                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 block h-4 w-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg py-1 z-50 max-h-96 overflow-y-auto">
                  <div className="px-4 py-2 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="text-sm font-medium text-gray-900">Notifications</h3>
      {unreadCount > 0 && (
                      <button 
                        onClick={markAllAsRead}
                        className="text-xs text-indigo-600 hover:text-indigo-800"
            >
                        Mark all as read
                      </button>
                    )}
                  </div>
                  
                  {notifications.length === 0 ? (
     <div className="px-4 py-3 text-sm text-gray-500">
                      No notifications
                    </div>
                  ) : (
    notifications.map(notification => (
                      <div 
                        key={notification.id}
                        className={`px-4 py-3 hover:bg-gray-50 ${!notification.isRead ? 'bg-indigo-50' : ''}`}
                      >
                        <div className="flex justify-between">
         <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                          <span className="text-xs text-gray-500">
                            {new Date(notification.createdAt).toLocaleDateString()}
                          </span>
                        </div>
              <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                        <div className="mt-2 flex justify-between">
                          {notification.link && (
                            <button 
            onClick={() => {
                                markAsRead(notification.id);
                                // In a real app, this would navigate to the link
                                alert(`Navigating to ${notification.link}`);
               }}
                              className="text-xs text-indigo-600 hover:text-indigo-800"
                            >
                 View
                            </button>
                          )}
                          {!notification.isRead && (
                            <button 
         onClick={() => markAsRead(notification.id)}
                              className="text-xs text-gray-500 hover:text-gray-700"
                            >
                              Mark as read
                            </button>
              )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
            
            <button
      onClick={onProfileClick}
              className="flex items-center space-x-2 hover:bg-gray-50 rounded-lg px-4 py-2 transition-colors duration-200"
            >
              <span className="text-sm font-medium text-gray-700">
                {currentUser.name}
      </span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            {currentUser.subscriptionStatus === 'free' && (
              <button
     onClick={onSubscribe}
                className="p-2 text-yellow-600 hover:text-yellow-700"
        >
                <Crown className="h-6 w-6" />
              </button>
            )}
            
            {/* Mobile Notifications */}
            <button 
              onClick={() => {
                setShowNotifications(!showNotifications);
       setIsMenuOpen(false);
              }}
       className="relative p-1 rounded-full text-gray-600 hover:text-indigo-600 focus:outline-none"
            >
              <Bell className="h-6 w-6" />
              {unreadCount > 0 && (
                <span className="absolute top-0 right-0 block h-4 w-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                  {unreadCount}
         </span>
              )}
            </button>
            
       <button
              onClick={() => {
                setIsMenuOpen(!isMenuOpen);
                setShowNotifications(false);
              }}
              className="text-gray-600 hover:text-gray-900 p-2"
        >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4">
            <div className="flex flex-col space-y-2">
              {navigation.map((item) => (
                <button
                  key={item.name}
          onClick={() => handleClick(item.section)}
                  className="text-gray-600 hover:text-indigo-600 px-3 py-2 text-base font-medium text-left"
                >
                  {item.name}
         </button>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <button
                onClick={() => {
                  onProfileClick();
                  setIsMenuOpen(false);
                }}
                className="flex items-center space-x-2 px-3 py-2 w-full hover:bg-gray-50"
              >
                <span className="text-sm font-medium text-gray-700">
                  {currentUser.name}
                </span>
     </button>
              <div className="px-3 py-2">
                <span className="text-sm text-gray-600">
                  Downloads: {currentUser.downloadedBooks}/2 free
                </span>
       </div>
            </div>
          </div>
        )}
        
        {/* Mobile Notifications */}
        {showNotifications && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="px-4 py-2 border-b border-gray-100 flex justify-between items-center">
       <h3 className="text-sm font-medium text-gray-900">Notifications</h3>
              {unreadCount > 0 && (
                <button 
                  onClick={markAllAsRead}
           className="text-xs text-indigo-600 hover:text-indigo-800"
                >
         Mark all as read
                </button>
              )}
            </div>
            
     {notifications.length === 0 ? (
              <div className="px-4 py-3 text-sm text-gray-500">
                No notifications
              </div>
            ) : (
       notifications.map(notification => (
                <div 
                  key={notification.id}
                  className={`px-4 py-3 hover:bg-gray-50 ${!notification.isRead ? 'bg-indigo-50' : ''}`}
                >
         <div className="flex justify-between">
                    <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                    <span className="text-xs text-gray-500">
                      {new Date(notification.createdAt).toLocaleDateString()}
                    </span>
           </div>
                  <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                  <div className="mt-2 flex justify-between">
                    {notification.link && (
                      <button 
            onClick={() => {
                          markAsRead(notification.id);
              alert(`Navigating to ${notification.link}`);
                        }}
                        className="text-xs text-indigo-600 hover:text-indigo-800"
                      >
                View
                      </button>
                    )}
                    {!notification.isRead && (
                      <button 
                        onClick={() => markAsRead(notification.id)}
                        className="text-xs text-gray-500 hover:text-gray-700"
                      >
                        Mark as read
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </header>
  );
}