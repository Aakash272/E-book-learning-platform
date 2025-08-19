import type { Book, User, ForumPost, Notification, Bookmark } from './types';

export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'Introduction to Computer Science',
    author: 'Dr. Sarah Johnson',
    description: 'A comprehensive guide to computer science fundamentals',
    coverUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97',
    category: 'Computer Science',
    price: 29.99,
    status: 'available',
    format: 'PDF',
    totalPages: 450,
    progress: 35
  },
  {
    id: '2',
    title: 'Advanced Mathematics',
    author: 'Prof. Michael Chen',
    description: 'Advanced concepts in mathematics for college students',
    coverUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb',
    category: 'Mathematics',
    price: 24.99,
    status: 'available',
    format: 'PDF',
    totalPages: 380
  },
  {
    id: '3',
    title: 'Modern Physics',
    author: 'Dr. Robert Wilson',
    description: 'Exploring modern physics theories and applications',
    coverUrl: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa',
    category: 'Physics',
    price: 34.99,
    status: 'available',
    format: 'PDF',
    totalPages: 520,
    progress: 15
  }
];

export const currentUser: User = {
  id: '1',
  name: 'Viva College',
  email: 'vivacollege@gmail.com',
  role: 'student',
  downloadedBooks: 1,
  profileImage: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79',
  subscriptionStatus: 'free',
  readingGoals: [
    {
      id: '1',
      userId: '1',
      startDate: '2025-02-01',
      endDate: '2025-02-28',
      targetBooks: 4,
      currentBooks: 2,
      targetPages: 1000,
      currentPages: 450
    }
  ]
};

export const mockForumPosts: ForumPost[] = [
  {
    id: '1',
    title: 'Understanding Quantum Computing',
    content: 'Can someone explain quantum computing in simple terms?',
    userId: '1',
    userName: 'Viva College',
    bookId: '1',
    bookTitle: 'Introduction to Computer Science',
    createdAt: '2025-02-15T10:00:00Z',
    comments: [],
    likes: 5
  }
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'New Book Available',
    message: 'Check out our latest addition: "Machine Learning Basics"',
    type: 'book',
    isRead: false,
    createdAt: '2025-02-15T09:00:00Z',
    link: '/store'
  },
  {
    id: '2',
    title: 'Forum Activity',
    message: 'Someone replied to your post about quantum computing',
    type: 'forum',
    isRead: false,
    createdAt: '2025-02-15T08:30:00Z',
    link: '/forum'
  }
];

export const mockBookmarks: Bookmark[] = [
  {
    id: '1',
    bookId: '1',
    userId: '1',
    page: 42,
    title: 'Important concept',
    createdAt: '2025-02-14T15:30:00Z'
  }
];