export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  coverUrl: string;
  category: string;
  price: number;
  status: 'available' | 'unavailable';
  format: string;
  totalPages: number;
  uploadDate?: string;
  uploadedBy?: string;
  progress?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  downloadedBooks: number;
  profileImage?: string;
  subscriptionStatus: 'free' | 'premium';
  readingGoals?: ReadingGoal[];
}

export interface ReadingGoal {
  id: string;
  userId: string;
  startDate: string;
  endDate: string;
  targetBooks: number;
  currentBooks: number;
  targetPages: number;
  currentPages: number;
}

export interface ForumPost {
  id: string;
  title: string;
  content: string;
  userId: string;
  userName: string;
  bookId?: string;
  bookTitle?: string;
  createdAt: string;
  comments: ForumComment[];
  likes: number;
}

export interface ForumComment {
  id: string;
  postId: string;
  userId: string;
  userName: string;
  content: string;
  createdAt: string;
  likes: number;
}

export interface BookNote {
  id: string;
  bookId: string;
  userId: string;
  content: string;
  page: number;
  color: string;
  isHighlight: boolean;
}

export interface Bookmark {
  id: string;
  bookId: string;
  userId: string;
  page: number;
  title: string;
  createdAt: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'book' | 'forum' | 'system';
  isRead: boolean;
  createdAt: string;
  link?: string;
}