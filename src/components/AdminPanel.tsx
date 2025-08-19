import React, { useState } from 'react';
import { Users, BookOpen, BarChart2, Settings, Search, Filter, Download, Upload, User, Clock } from 'lucide-react';
import { mockBooks, mockForumPosts } from '../data';
import type { Book, User as UserType } from '../types';

export function AdminPanel() {
  const [activeTab, setActiveTab] = useState<'users' | 'books' | 'analytics' | 'settings'>('users');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const users: UserType[] = [
    {
      id: '1',
      name: 'RCOEM ',
      email: 'singhav@gmail.com',
      role: 'student',
      downloadedBooks: 1,
      profileImage: '',
      subscriptionStatus: 'free'
    },
    {
      id: '2',
      name: 'Aakash Singh',
      email: 'aakashvsingh@example.com',
      role: 'student',
      downloadedBooks: 3,
      subscriptionStatus: 'premium'
    },
    {
      id: '3',
      name: 'Nikki Singh',
      email: 'nikkis@example.com',
      role: 'teacher',
      downloadedBooks: 5,
      subscriptionStatus: 'premium'
    },
    {
      id: '4',
      name: 'Ankit Singh',
      email: 'ankitsingh@example.com',
      role: 'student',
      downloadedBooks: 2,
      subscriptionStatus: 'free'
    },
    {
      id: '5',
      name: 'vinod',
      email: 'winod@example.com',
      role: 'admin',
      downloadedBooks: 0,
      subscriptionStatus: 'premium'
    }
  ];
  const categories = Array.from(
    new Set(mockBooks.map((book) => book.category))
  );

  const filteredBooks = mockBooks.filter((book) => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredUsers = users.filter((user) => {
    return user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const downloadsByCategory = categories.map(category => {
    const booksInCategory = mockBooks.filter(book => book.category === category);
    const totalDownloads = booksInCategory.length * Math.floor(Math.random() * 20);
    return { category, downloads: totalDownloads };
  });

  const usersByRole = [
    { role: 'student', count: users.filter(user => user.role === 'student').length },
    { role: 'teacher', count: users.filter(user => user.role === 'teacher').length },
    { role: 'admin', count: users.filter(user => user.role === 'admin').length }
  ];

  const forumActivityByDay = [
    { day: 'Monday', posts: 5, comments: 12 },
    { day: 'Tuesday', posts: 8, comments: 20 },
    { day: 'Wednesday', posts: 12, comments: 30 },
    { day: 'Thursday', posts: 7, comments: 15 },
    { day: 'Friday', posts: 10, comments: 25 },
    { day: 'Saturday', posts: 3, comments: 8 },
    { day: 'Sunday', posts: 2, comments: 5 }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
    <div className="w-64 bg-white shadow-md h-screen sticky top-0">
  <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-900">Admin Panel</h2>
  </div>
          <nav className="p-4 space-y-1">
            <button
      onClick={() => setActiveTab('users')}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium ${
   activeTab === 'users' 
                  ? 'bg-indigo-50 text-indigo-700' 
      : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
    <Users className="h-5 w-5" />
              <span>Users</span>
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
              <span>Books</span>
            </button>
            
            <button
              onClick={() => setActiveTab('analytics')}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium ${
                activeTab === 'analytics' 
                  ? 'bg-indigo-50 text-indigo-700' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <BarChart2 className="h-5 w-5" />
              <span>Analytics</span>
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
          </nav>
        </div>
        
        {/* Main content */}
        <div className="flex-1 p-8">
          {activeTab === 'users' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Users</h2>
                <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                  <User className="h-4 w-4 mr-2" />
                  Add User
                </button>
              </div>
              
              <div className="mb-6">
                <div className="relative flex-1 max-w-lg">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search users by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                  {filteredUsers.map((user) => (
                    <li key={user.id}>
                      <div className="px-6 py-4 flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          {user.profileImage ? (
                            <img 
                              className="h-10 w-10 rounded-full" 
                              src={user.profileImage} 
                              alt={user.name} 
                            />
                          ) : (
                            <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                              <User className="h-6 w-6 text-indigo-600" />
                            </div>
                          )}
                        </div>
                        <div className="ml-4 flex-1">
                          <div className="flex justify-between">
                            <div>
                              <h3 className="text-sm font-medium text-gray-900">{user.name}</h3>
                              <p className="text-sm text-gray-500">{user.email}</p>
                            </div>
                            <div className="flex items-center space-x-4">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                user.role === 'admin' 
                                  ? 'bg-purple-100 text-purple-800' 
                                  : user.role === 'teacher' 
                                    ? 'bg-blue-100 text-blue-800' 
                                    : 'bg-green-100 text-green-800'
                              }`}>
                                {user.role}
                              </span>
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                user.subscriptionStatus === 'premium' 
                                  ? 'bg-yellow-100 text-yellow-800' 
                                  : 'bg-gray-100 text-gray-800'
                              }`}>
                                {user.subscriptionStatus}
                              </span>
                              <div className="text-sm text-gray-500">
                                Downloads: {user.downloadedBooks}
                              </div>
                              <button className="text-indigo-600 hover:text-indigo-900 text-sm font-medium">
                                Edit
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          
          {activeTab === 'books' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Books</h2>
                <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Book
                </button>
              </div>
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div className="relative flex-1 max-w-lg">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search books by title or author..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                
                <div className="flex items-center space-x-2">
                  <Filter className="h-5 w-5 text-gray-400" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="rounded-lg border border-gray-300 py-2 pl-3 pr-10 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value="">All Categories</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                  {filteredBooks.map((book) => (
                    <li key={book.id}>
                      <div className="px-6 py-4 flex items-center">
                        <div className="flex-shrink-0 h-16 w-12">
                          <img 
                            className="h-16 w-12 object-cover rounded" 
                            src={book.coverUrl} 
                            alt={book.title} 
                          />
                        </div>
                        <div className="ml-4 flex-1">
                          <div className="flex justify-between">
                            <div>
                              <h3 className="text-sm font-medium text-gray-900">{book.title}</h3>
                              <p className="text-sm text-gray-500">by {book.author}</p>
                              <div className="mt-1 flex items-center">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 mr-2">
                                  {book.category}
                                </span>
                                <span className="text-xs text-gray-500">
                                  {book.format} • {book.totalPages} pages
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center space-x-4">
                              <div className="text-sm text-gray-500 flex items-center">
                                <Clock className="h-4 w-4 mr-1" />
                                <span>{new Date(book.uploadDate || '').toLocaleDateString()}</span>
                              </div>
                              <div className="text-sm font-medium text-gray-900">
                                ${book.price.toFixed(2)}
                              </div>
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                book.status === 'available' 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-gray-100 text-gray-800'
                              }`}>
                                {book.status}
                              </span>
                              <div className="flex space-x-2">
                                <button className="text-indigo-600 hover:text-indigo-900 text-sm font-medium">
                                  Edit
                                </button>
                                <button className="text-red-600 hover:text-red-900 text-sm font-medium">
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          
          {activeTab === 'analytics' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Analytics</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">User Statistics</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-500">Total Users</span>
                        <span className="text-sm font-medium text-gray-900">{users.length}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                      </div>
                    </div>
                    
                    {usersByRole.map((item) => (
                      <div key={item.role}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-gray-500 capitalize">{item.role}s</span>
                          <span className="text-sm font-medium text-gray-900">{item.count}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              item.role === 'admin' 
                                ? 'bg-purple-500' 
                                : item.role === 'teacher' 
                                  ? 'bg-blue-500' 
                                  : 'bg-green-500'
                            }`} 
                            style={{ width: `${(item.count / users.length) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Book Downloads by Category</h3>
                  <div className="space-y-4">
                    {downloadsByCategory.map((item) => (
                      <div key={item.category}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-gray-500">{item.category}</span>
                          <span className="text-sm font-medium text-gray-900">{item.downloads}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-indigo-600 h-2 rounded-full" 
                            style={{ width: `${(item.downloads / Math.max(...downloadsByCategory.map(d => d.downloads))) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Forum Activity</h3>
                  <div className="space-y-4">
                    {forumActivityByDay.map((item) => (
                      <div key={item.day}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-gray-500">{item.day}</span>
                          <span className="text-sm font-medium text-gray-900">
                            {item.posts} posts, {item.comments} comments
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-indigo-600 h-2 rounded-full" 
                            style={{ width: `${(item.posts + item.comments) / Math.max(...forumActivityByDay.map(d => d.posts + d.comments)) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Monthly Revenue</h3>
                  <div className="h-64 flex items-end space-x-2">
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, index) => {
                      const height = 30 + Math.random() * 70;
                      return (
                        <div key={month} className="flex-1 flex flex-col items-center">
                          <div 
                            className="w-full bg-indigo-600 rounded-t-md" 
                            style={{ height: `${height}%` }}
                          ></div>
                          <span className="text-xs text-gray-500 mt-1">{month}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Popular Books</h3>
                  <ul className="divide-y divide-gray-200">
                    {mockBooks.slice(0, 5).map((book, index) => (
                      <li key={book.id} className="py-3 flex items-center">
                        <span className="text-lg font-bold text-gray-400 mr-4">{index + 1}</span>
                        <div className="flex-shrink-0 h-10 w-8">
                          <img 
                            className="h-10 w-8 object-cover rounded" 
                            src={book.coverUrl} 
                            alt={book.title} 
                          />
                        </div>
                        <div className="ml-3 flex-1">
                          <p className="text-sm font-medium text-gray-900">{book.title}</p>
                          <p className="text-xs text-gray-500">by {book.author}</p>
                        </div>
                        <div className="flex items-center">
                          <Download className="h-4 w-4 text-gray-400 mr-1" />
                          <span className="text-sm text-gray-500">{20 - index * 3}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'settings' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Platform Settings</h2>
              
              <div className="bg-white shadow rounded-lg overflow-hidden mb-6">
                <div className="p-6 border-b">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">General Settings</h3>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="platform-name" className="block text-sm font-medium text-gray-700 mb-1">
                        Platform Name
                      </label>
                      <input
                        type="text"
                        id="platform-name"
                        defaultValue="eBook Learning Platform"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-1">
                        Contact Email
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        defaultValue="vivacollege@gmail.com"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="free-downloads" className="block text-sm font-medium text-gray-700 mb-1">
                        Free Downloads Limit
                      </label>
                      <input
                        type="number"
                        id="free-downloads"
                        defaultValue="2"
                        min="0"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="p-6 border-b">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Payment Settings</h3>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="subscription-price" className="block text-sm font-medium text-gray-700 mb-1">
                        Monthly Subscription Price ($)
                      </label>
                      <input
                        type="number"
                        id="subscription-price"
                        defaultValue="9.99"
                        min="0"
                        step="0.01"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="per-book-price" className="block text-sm font-medium text-gray-700 mb-1">
                        Default Per-Book Price ($)
                      </label>
                      <input
                        type="number"
                        id="per-book-price"
                        defaultValue="4.99"
                        min="0"
                        step="0.01"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                    <div className="flex items-center">
                      <input
                        id="enable-payments"
                        type="checkbox"
                        defaultChecked
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                      />
                      <label htmlFor="enable-payments" className="ml-2 block text-sm text-gray-900">
                        Enable payment system
                      </label>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Notification Settings</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-700">Email Notifications</p>
                        <p className="text-xs text-gray-500">Send email notifications for new books and updates</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-700">Forum Notifications</p>
                        <p className="text-xs text-gray-500">Send notifications for forum activity</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-700">Payment Notifications</p>
                        <p className="text-xs text-gray-500">Send notifications for payment events</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end">
                <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                  Save Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}