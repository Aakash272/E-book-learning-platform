import React, { useState } from 'react';
import { Book, Download, Bookmark } from 'lucide-react';
import type { Book as BookType } from '../types';
import { currentUser } from '../data';
import { BookPreview } from './BookPreview';
interface BookCardProps {
book: BookType;
onDownload: (book: BookType) => void;
}
export function BookCard({ book, onDownload }: BookCardProps) {
const [showPreview, setShowPreview] = useState(false);
const needsPayment = currentUser.downloadedBooks >= 2;
  return (
    <>
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
<img
    src={book.coverUrl}
  alt={book.title}
  className="w-full h-48 object-cover cursor-pointer"
  onClick={() => setShowPreview(true)}
        />
<div className="p-4">
<h3 className="text-lg font-semibold text-gray-900">{book.title}</h3>
  <p className="text-sm text-gray-600 mb-2">by {book.author}</p>
  <p className="text-sm text-gray-500 mb-4">{book.description}</p>
  {book.progress !== undefined && book.progress > 0 && (
   <div className="mb-4">
    <div className="w-full bg-gray-200 rounded-full h-2">
          <div
      className="bg-indigo-600 h-2 rounded-full"
          style={{ width: `${book.progress}%` }}
                />
              </div>
     <span className="text-xs text-gray-600">{book.progress}% complete</span>
            </div>
          )}

          <div className="flex justify-between items-center">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
     {book.category}
            </span>
            <div className="flex space-x-2">
              <button
        className="p-2 text-gray-600 hover:text-indigo-600"
                title="Bookmark"
              >
       <Bookmark className="h-5 w-5" />
              </button>
              <button
                onClick={() => onDownload(book)}
        className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium ${
                  needsPayment
             ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
      <Download className="h-4 w-4" />
                <span>{needsPayment ? `Purchase ($${book.price})` : 'Download'}</span>
       </button>
            </div>
          </div>
        </div>
      </div>

      {showPreview && (
        <BookPreview book={book} onClose={() => setShowPreview(false)} />
      )}
    </>
  );
}