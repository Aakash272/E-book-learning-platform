import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Edit, Save, Check } from 'lucide-react';
import type { Book } from '../types';
interface BookPreviewProps {
  book: Book;
  onClose: () => void;
}
export function BookPreview({ book, onClose }: BookPreviewProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState('');
  const previewPages = 6;

  const pageContent = {
    1: `Chapter 1: Introduction\n\nThis is the beginning of ${book.title}. Here we introduce the main concepts that will be covered throughout the book.\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,
    2: `1.1 Core Concepts\n\nIn this section, we dive deeper into the fundamental principles that form the foundation of our subject matter.\n\nUt enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`,
    3: `1.2 Practical Applications\n\nHere we explore how these concepts apply to real-world scenarios and practical implementations.\n\nDuis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.`,
    4: `Chapter 2: Advanced Topics\n\nMoving forward, we examine more complex aspects of the subject and their implications.\n\nExcepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`,
    5: `2.1 Case Studies\n\nThrough these examples, we'll see how our concepts work in practice and learn from real situations.\n\nSed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.`,
    6: `2.2 Future Directions\n\nFinally, we look ahead to emerging trends and future developments in the field.\n\nNemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur.`
  };
  const handlePageChange = (direction: 'prev' | 'next') => {
    if (direction === 'prev' && currentPage > 1) {
      setCurrentPage(currentPage - 1);
      setIsEditing(false);
      setEditedContent('');
    } else if (direction === 'next' && currentPage < previewPages) {
      setCurrentPage(currentPage + 1);
      setIsEditing(false);
      setEditedContent('');
    }
  };
  const handleEdit = () => {
    setIsEditing(true);
    setEditedContent(pageContent[currentPage as keyof typeof pageContent]);
  };
  const handleSave = () => {
    alert('Changes saved! (Demo only)');
    setIsEditing(false);
  };
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
   <div className="p-4 border-b flex justify-between items-center">
          <div>
   <h2 className="text-xl font-bold text-gray-900">{book.title}</h2>
            <p className="text-sm text-gray-500">by {book.author}</p>
          </div>
          <div className="flex items-center space-x-2">
     {!isEditing && (
     <button
                onClick={handleEdit}
        className="p-2 rounded-full hover:bg-gray-100 text-gray-600"
                title="Edit page"
      >
                <Edit className="h-5 w-5" />
   </button>
            )}
            <button
   onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 text-gray-600"
            >
   <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="prose max-w-none">
   {isEditing ? (
              <textarea
     value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
    className="w-full h-[calc(100vh-300px)] p-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            ) : (
              <div className="whitespace-pre-wrap">
                {pageContent[currentPage as keyof typeof pageContent]}
              </div>
            )}
          </div>
        </div>

        <div className="p-4 border-t flex justify-between items-center">
          <button
            onClick={() => handlePageChange('prev')}
  disabled={currentPage === 1 || isEditing}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md ${
   currentPage === 1 || isEditing
                ? 'text-gray-400 cursor-not-allowed'
     : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
            <span>Previous</span>
          </button>

          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-500">
              Page {currentPage} of {previewPages} (Preview)
            </span>
            {isEditing && (
              <button
      onClick={handleSave}
                className="flex items-center space-x-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                <Check className="h-4 w-4" />
      <span>Save Changes</span>
              </button>
            )}
          </div>

          <button
            onClick={() => handlePageChange('next')}
   disabled={currentPage === previewPages || isEditing}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md ${
    currentPage === previewPages || isEditing
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span>Next</span>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}