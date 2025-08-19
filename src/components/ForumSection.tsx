import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, Send, Clock, User } from 'lucide-react';
import { mockForumPosts } from '../data';
import type { ForumPost, ForumComment } from '../types';

export default function ForumSection() {
  console.log('ForumSection rendering with posts:', mockForumPosts);
  const [posts, setPosts] = useState(mockForumPosts);
  const [activePost, setActivePost] = useState<ForumPost | null>(null);
  const [newComment, setNewComment] = useState('');
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    bookId: ''
  });
  const [isCreatingPost, setIsCreatingPost] = useState(false);

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.likes + 1 } 
        : post
    ));
  };

  const handleCommentLike = (postId: string, commentId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? {
            ...post,
            comments: post.comments.map(comment => 
              comment.id === commentId 
                ? { ...comment, likes: comment.likes + 1 } 
                : comment
            )
          } 
        : post
    ));
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePost || !newComment.trim()) return;

    const newCommentObj: ForumComment = {
      id: Date.now().toString(),
      postId: activePost.id,
      userId: '1',
      userName: 'Viva College',
      content: newComment,
      createdAt: new Date().toISOString(),
      likes: 0
    };

    setPosts(posts.map(post => 
      post.id === activePost.id 
        ? { ...post, comments: [...post.comments, newCommentObj] } 
        : post
    ));

    setNewComment('');
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title.trim() || !newPost.content.trim()) return;

    const newPostObj: ForumPost = {
      id: Date.now().toString(),
      title: newPost.title,
      content: newPost.content,
      userId: '1',
      userName: 'Viva College',
      bookId: newPost.bookId || undefined,
      bookTitle: newPost.bookId ? mockForumPosts.find(p => p.bookId === newPost.bookId)?.bookTitle : undefined,
      createdAt: new Date().toISOString(),
      comments: [],
      likes: 0
    };

    setPosts([newPostObj, ...posts]);
    setNewPost({ title: '', content: '', bookId: '' });
    setIsCreatingPost(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="forum">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Discussion Forum</h2>
        <button
          type="button"
          onClick={() => setIsCreatingPost(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <MessageSquare className="h-4 w-4 mr-2" />
          New Discussion
        </button>
      </div>

      {isCreatingPost ? (
        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Start a New Discussion</h3>
          <form onSubmit={handleCreatePost}>
            <div className="mb-4">
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                Title
              </label>
              <input
                type="text"
                id="title"
                value={newPost.title}
                onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Enter a title for your discussion"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">
                Content
              </label>
              <textarea
                id="content"
                value={newPost.content}
                onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Share your thoughts or questions..."
                required
              />
            </div>
            <div className="mb-6">
              <label htmlFor="bookId" className="block text-sm font-medium text-gray-700 mb-1">
                Related Book (Optional)
              </label>
              <select
                id="bookId"
                value={newPost.bookId}
                onChange={(e) => setNewPost({ ...newPost, bookId: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">Select a book</option>
                {Array.from(new Set(mockForumPosts.map(post => post.bookId))).filter(Boolean).map((bookId) => {
                  const post = mockForumPosts.find(p => p.bookId === bookId);
                  return (
                    <option key={bookId} value={bookId}>
                      {post?.bookTitle}
                    </option>
                  );
                })}
              </select>
            </div>
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setIsCreatingPost(false)}
                className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <Send className="h-4 w-4 mr-2" />
                Post Discussion
              </button>
            </div>
          </form>
        </div>
      ) : activePost ? (
        <div className="bg-white shadow rounded-lg overflow-hidden mb-8">
          <div className="p-6 border-b">
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-medium text-gray-900">{activePost.title}</h3>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="text-sm text-indigo-600 hover:text-indigo-800"
              >
                Back to Discussions
              </button>
            </div>
            <div className="flex items-center mt-2 text-sm text-gray-500">
              <User className="h-4 w-4 mr-1" />
              <span className="mr-3">{activePost.userName}</span>
              <Clock className="h-4 w-4 mr-1" />
              <span>{formatDate(activePost.createdAt)}</span>
            </div>
            {activePost.bookTitle && (
              <div className="mt-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                  Book: {activePost.bookTitle}
                </span>
              </div>
            )}
            <p className="mt-4 text-gray-700">{activePost.content}</p>
            <div className="mt-4 flex items-center">
              <button
                type="button"
                onClick={() => handleLike(activePost.id)}
                className="inline-flex items-center text-gray-500 hover:text-indigo-600"
              >
                <ThumbsUp className="h-4 w-4 mr-1" />
                <span>{activePost.likes}</span>
              </button>
            </div>
          </div>

          <div className="p-6 bg-gray-50">
            <h4 className="text-lg font-medium text-gray-900 mb-4">
              Comments ({activePost.comments.length})
            </h4>
            <div className="space-y-4 mb-6">
              {activePost.comments.length > 0 ? (
                activePost.comments.map((comment) => (
                  <div key={comment.id} className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="flex justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <User className="h-4 w-4 mr-1" />
                        <span className="font-medium text-gray-900 mr-2">{comment.userName}</span>
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{formatDate(comment.createdAt)}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCommentLike(activePost.id, comment.id)}
                        className="inline-flex items-center text-gray-500 hover:text-indigo-600"
                      >
                        <ThumbsUp className="h-4 w-4 mr-1" />
                        <span>{comment.likes}</span>
                      </button>
                    </div>
                    <p className="mt-2 text-gray-700">{comment.content}</p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">No comments yet. Be the first to comment!</p>
              )}
            </div>

            <form onSubmit={handleAddComment}>
              <div className="flex items-start space-x-3">
                <div className="min-w-0 flex-1">
                  <textarea
                    rows={3}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                    placeholder="Add a comment..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                  <Send className="h-4 w-4 mr-1" />
                  Post
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-white shadow rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
              <div className="flex justify-between">
                <h3 
                  className="text-lg font-medium text-gray-900 hover:text-indigo-600 cursor-pointer"
                  onClick={() => setActivePost(post)}
                >
                  {post.title}
                </h3>
                <div className="flex items-center space-x-4">
                  <span className="inline-flex items-center text-gray-500">
                    <MessageSquare className="h-4 w-4 mr-1" />
                    <span>{post.comments.length}</span>
                  </span>
                  <button
                    onClick={() => handleLike(post.id)}
                    className="inline-flex items-center text-gray-500 hover:text-indigo-600"
                  >
                    <ThumbsUp className="h-4 w-4 mr-1" />
                    <span>{post.likes}</span>
                  </button>
                </div>
              </div>
              <div className="flex items-center mt-2 text-sm text-gray-500">
                <User className="h-4 w-4 mr-1" />
                <span className="mr-3">{post.userName}</span>
                <Clock className="h-4 w-4 mr-1" />
                <span>{formatDate(post.createdAt)}</span>
              </div>
              {post.bookTitle && (
                <div className="mt-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                    Book: {post.bookTitle}
                  </span>
                </div>
              )}
              <p className="mt-2 text-gray-700 line-clamp-2">{post.content}</p>
              <button
                onClick={() => setActivePost(post)}
                className="mt-3 text-sm text-indigo-600 hover:text-indigo-800"
              >
                Read more
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}