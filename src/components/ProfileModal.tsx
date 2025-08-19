import React, { useState } from 'react';
import { X, User, Book, BookOpen, Settings, Bell, CreditCard, LogOut } from 'lucide-react';
import type { User as UserType, Book as BookType } from '../types';
import { mockBooks } from '../data';
interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserType;
}
export function ProfileModal({ isOpen, onClose, user }: ProfileModalProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'books' | 'settings'>('profile');
  
  if (!isOpen) return null;
  const userBooks = mockBooks.filter((_, index) => index < user.downloadedBooks);

  const soldBooks = mockBooks.filter((book) => book.uploadedBy === user.role);
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex justify-between items-center border-b p-4">
  <h2 className="text-xl font-bold text-gray-900">My Account</h2>
          <button
   onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <div className="flex flex-col md:flex-row h-full overflow-hidden">
          <div className="w-full md:w-64 bg-gray-50 p-4 border-r border-gray-200">
  <div className="flex items-center space-x-3 mb-6">
  {user.profileImage ? (
 <img 
    src={user.profileImage} 
     alt={user.name} 
      className="h-12 w-12 rounded-full object-cover"
                />
              ) : (
                <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center">
                  <User className="h-6 w-6 text-indigo-600" />
                </div>
              )}
              <div>
                <h3 className="font-medium text-gray-900">{user.name}</h3>
                <p className="text-sm text-gray-500">{user.email}</p>
              </div>
            </div>
            
            <nav className="space-y-1">
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium ${
                  activeTab === 'profile' 
                    ? 'bg-indigo-50 text-indigo-700' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <User className="h-5 w-5" />
                <span>Profile</span>
              </button>
              
              <button
                onClick={() => setActiveTab('books')}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium ${
                  activeTab === 'books' 
                    ? 'bg-indigo-50 text-indigo-700' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <BookOpen className="h-5 w-5" />
                <span>My Books</span>
              </button>
              
              <button
                onClick={() => setActiveTab('settings')}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium ${
                  activeTab === 'settings' 
                    ? 'bg-indigo-50 text-indigo-700' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Settings className="h-5 w-5" />
                <span>Settings</span>
              </button>
              
              <hr className="my-2 border-gray-200" />
              
              <button
                className="w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                <LogOut className="h-5 w-5" />
                <span>Sign Out</span>
              </button>
            </nav>
          </div>
          
          {/* Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Profile Information</h3>
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-gray-500">Full Name</p>
                        <p className="mt-1 text-sm text-gray-900">{user.name}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Email</p>
                        <p className="mt-1 text-sm text-gray-900">{user.email}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Role</p>
                        <p className="mt-1 text-sm text-gray-900 capitalize">{user.role}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Subscription</p>
                        <p className="mt-1 text-sm text-gray-900 capitalize">{user.subscriptionStatus || 'Free'}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Reading Goals</h3>
                  {user.readingGoals && user.readingGoals.length > 0 ? (
                    <div className="bg-white border border-gray-200 rounded-lg p-4">
                      {user.readingGoals.map((goal) => (
                        <div key={goal.id} className="mb-4">
                          <div className="flex justify-between items-center mb-2">
                            <p className="text-sm font-medium text-gray-900">
                              Weekly Goal ({new Date(goal.startDate).toLocaleDateString()} - {new Date(goal.endDate).toLocaleDateString()})
                            </p>
                            <span className="text-xs font-medium text-indigo-600">
                              {Math.round((goal.currentPages / goal.targetPages) * 100)}% Complete
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div 
                              className="bg-indigo-600 h-2.5 rounded-full" 
                              style={{ width: `${Math.min(100, Math.round((goal.currentPages / goal.targetPages) * 100))}%` }}
                            ></div>
                          </div>
                          <div className="flex justify-between mt-2 text-xs text-gray-500">
                            <span>{goal.currentPages} of {goal.targetPages} pages</span>
                            <span>{goal.currentBooks} of {goal.targetBooks} books</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                      <p className="text-sm text-gray-500">No reading goals set</p>
                      <button className="mt-2 text-sm text-indigo-600 font-medium">
                        Set a reading goal
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            {activeTab === 'books' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">My Downloaded Books</h3>
                  {userBooks.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {userBooks.map((book) => (
                        <div key={book.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                          <img 
                            src={book.coverUrl} 
                            alt={book.title} 
                            className="w-full h-40 object-cover"
                          />
                          <div className="p-4">
                            <h4 className="text-sm font-medium text-gray-900">{book.title}</h4>
                            <p className="text-xs text-gray-500">by {book.author}</p>
                            {book.progress !== undefined && (
                              <div className="mt-2">
                                <div className="w-full bg-gray-200 rounded-full h-1.5">
                                  <div 
                                    className="bg-indigo-600 h-1.5 rounded-full" 
                                    style={{ width: `${book.progress}%` }}
                                  ></div>
                                </div>
                                <p className="mt-1 text-xs text-gray-500">{book.progress}% complete</p>
                              </div>
                            )}
                            <button className="mt-2 text-xs text-indigo-600 font-medium">
                              Continue Reading
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                      <p className="text-sm text-gray-500">No books downloaded yet</p>
                      <button className="mt-2 text-sm text-indigo-600 font-medium">
                        Browse Books
                      </button>
                    </div>
                  )}
                </div>
                
                {user.role === 'teacher' || user.role === 'admin' ? (
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Books I'm Selling</h3>
                    {soldBooks.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {soldBooks.map((book) => (
                          <div key={book.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                            <img 
                              src={book.coverUrl} 
                              alt={book.title} 
                              className="w-full h-40 object-cover"
                            />
                            <div className="p-4">
                              <h4 className="text-sm font-medium text-gray-900">{book.title}</h4>
                              <p className="text-xs text-gray-500">by {book.author}</p>
                              <div className="flex justify-between items-center mt-2">
                                <span className="text-xs font-medium text-gray-900">${book.price.toFixed(2)}</span>
                                <span className="text-xs text-gray-500 capitalize">{book.status}</span>
                              </div>
                              <button className="mt-2 text-xs text-indigo-600 font-medium">
                                Edit Listing
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                        <p className="text-sm text-gray-500">You haven't listed any books for sale</p>
                        <button className="mt-2 text-sm text-indigo-600 font-medium">
                          Sell a Book
                        </button>
                      </div>
                    )}
                  </div>
                ) : null}
              </div>
            )}
            
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Account Settings</h3>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        defaultValue={user.name}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        defaultValue={user.email}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                        Password
                      </label>
                      <input
                        type="password"
                        id="password"
                        placeholder="••••••••"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                      />
                    </div>
                    <button className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 text-sm font-medium">
                      Save Changes
                    </button>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Notification Preferences</h3>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-700">New Book Notifications</p>
         <p className="text-xs text-gray-500">Get notified when new books are added</p>
                      </div>
<label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
     <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
         <p className="text-sm font-medium text-gray-700">Forum Activity</p>
                        <p className="text-xs text-gray-500">Get notified about replies to your posts</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-700">Reading Goal Reminders</p>
                        <p className="text-xs text-gray-500">Get reminders about your reading goals</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-700">Email Notifications</p>
                        <p className="text-xs text-gray-500">Receive notifications via email</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Privacy Settings</h3>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-700">Public Profile</p>
                        <p className="text-xs text-gray-500">Allow others to see your profile</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-700">Reading Activity</p>
                        <p className="text-xs text-gray-500">Share your reading activity with others</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}