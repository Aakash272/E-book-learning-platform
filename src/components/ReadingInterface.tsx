import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Bookmark, Highlighter, MessageSquare, X, Save } from 'lucide-react';
import { mockBooks, mockBookmarks } from '../data';
import type { Book, BookNote } from '../types';

interface ReadingInterfaceProps {
  bookId: string;
  onClose: () => void;
}

export function ReadingInterface({ bookId, onClose }: ReadingInterfaceProps) {
  const book = mockBooks.find(b => b.id === bookId) || mockBooks[0];
  const [currentPage, setCurrentPage] = useState(1);
  const [showNotes, setShowNotes] = useState(false);
  const [activeNote, setActiveNote] = useState<BookNote | null>(null);
  const [noteText, setNoteText] = useState('');
  const [bookmarks, setBookmarks] = useState(mockBookmarks);
  const [notes, setNotes] = useState<BookNote[]>([
    {
      id: '1',
      bookId: book.id,
      userId: '1',
      content: 'This is an important concept to remember for the exam.',
      page: 12,
      color: '#FFEB3B',
      isHighlight: true
    },
    {
      id: '2',
      bookId: book.id,
      userId: '1',
      content: 'I need to research more about this topic.',
      page: 25,
      color: '#4CAF50',
      isHighlight: false
    }
  ]);

  const totalPages = book.totalPages || 100;
  const progress = Math.round((currentPage / totalPages) * 100);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleAddBookmark = () => {
    const existingBookmark = bookmarks.find(b => b.bookId === book.id && b.page === currentPage);
    
    if (existingBookmark) {
      setBookmarks(bookmarks.filter(b => b.id !== existingBookmark.id));
    } else {
      const newBookmark = {
        id: Date.now().toString(),
        bookId: book.id,
        userId: '1',
        page: currentPage,
        title: `Page ${currentPage}`,
        createdAt: new Date().toISOString()
      };
      setBookmarks([...bookmarks, newBookmark]);
    }
  };

  const handleAddNote = () => {
    if (activeNote) {

      setNotes(notes.map(note => 
        note.id === activeNote.id 
          ? { ...note, content: noteText } 
          : note
      ));
      setActiveNote(null);
      setNoteText('');
    } else if (noteText.trim()) {
      const newNote: BookNote = {
        id: Date.now().toString(),
        bookId: book.id,
        userId: '1',
        content: noteText,
        page: currentPage,
        color: '#4CAF50',
        isHighlight: false
      };
      setNotes([...notes, newNote]);
      setNoteText('');
    }
  };

  const isPageBookmarked = bookmarks.some(b => b.bookId === book.id && b.page === currentPage);
  const pageNotes = notes.filter(n => n.bookId === book.id && n.page === currentPage);

  return (
    <div className="fixed inset-0 bg-gray-100 z-50 flex flex-col">
      <div className="bg-white shadow-sm p-4 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>
          <div>
            <h2 className="text-lg font-medium text-gray-900">{book.title}</h2>
            <p className="text-sm text-gray-500">by {book.author}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowNotes(!showNotes)}
            className={`p-2 rounded-full ${showNotes ? 'bg-indigo-100 text-indigo-600' : 'hover:bg-gray-100 text-gray-600'}`}
          >
            <MessageSquare className="h-5 w-5" />
          </button>
          <button
            onClick={handleAddBookmark}
            className={`p-2 rounded-full ${isPageBookmarked ? 'bg-yellow-100 text-yellow-600' : 'hover:bg-gray-100 text-gray-600'}`}
          >
            <Bookmark className="h-5 w-5" />
          </button>
          <button
            className="p-2 rounded-full hover:bg-gray-100 text-gray-600"
          >
            <Highlighter className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto p-8 bg-white mx-auto max-w-3xl shadow-md my-8 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Chapter {Math.ceil(currentPage / 10)}</h3>
            <p className="mb-4">
              This is a sample page content for {book.title} on page {currentPage}. In a real application, this would display the actual content of the eBook.
            </p>
            <p className="mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p className="mb-4">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            
            {pageNotes.filter(n => n.isHighlight).map((highlight) => (
              <div 
                key={highlight.id}
                className="my-4 p-2 rounded-md"
                style={{ backgroundColor: `${highlight.color}40` }}
              >
                <p className="font-medium">Highlighted text would appear here in a real application.</p>
                {highlight.content && (
                  <p className="text-sm mt-1 text-gray-700">{highlight.content}</p>
                )}
              </div>
            ))}
            
            <p className="mb-4">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
            </p>
            <p className="mb-4">
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
            </p>
          </div>
          <div className="p-4 bg-white border-t flex justify-between items-center">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage <= 1}
              className={`p-2 rounded-md ${currentPage <= 1 ? 'text-gray-300' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            
            <div className="text-center">
              <div className="text-sm text-gray-500">
                Page {currentPage} of {totalPages}
              </div>
              <div className="w-48 bg-gray-200 rounded-full h-2 mt-1">
                <div
                  className="bg-indigo-600 h-2 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
              className={`p-2 rounded-md ${currentPage >= totalPages ? 'text-gray-300' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
        {showNotes && (
          <div className="w-80 bg-white border-l overflow-y-auto flex flex-col">
            <div className="p-4 border-b">
              <h3 className="font-medium text-gray-900">Notes & Bookmarks</h3>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <div className="p-4 border-b">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Bookmarks</h4>
                {bookmarks.filter(b => b.bookId === book.id).length > 0 ? (
                  <div className="space-y-2">
                    {bookmarks
                      .filter(b => b.bookId === book.id)
                      .sort((a, b) => a.page - b.page)
                      .map((bookmark) => (
                        <button
                          key={bookmark.id}
                          onClick={() => handlePageChange(bookmark.page)}
                          className={`flex items-center space-x-2 w-full text-left p-2 rounded-md ${
                            currentPage === bookmark.page ? 'bg-yellow-50' : 'hover:bg-gray-50'
                          }`}
                        >
                          <Bookmark className={`h-4 w-4 ${currentPage === bookmark.page ? 'text-yellow-500' : 'text-gray-400'}`} />
                          <div>
                            <p className="text-sm font-medium text-gray-700">Page {bookmark.page}</p>
                            <p className="text-xs text-gray-500">{new Date(bookmark.createdAt).toLocaleDateString()}</p>
                          </div>
                        </button>
                      ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">No bookmarks yet</p>
                )}
              </div>
              <div className="p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Notes</h4>
                {pageNotes.filter(n => !n.isHighlight).length > 0 ? (
                  <div className="space-y-3">
                    {pageNotes
                      .filter(n => !n.isHighlight)
                      .map((note) => (
                        <div 
                          key={note.id}
                          className="p-3 bg-gray-50 rounded-md"
                        >
                          <div className="flex justify-between items-start">
                            <p className="text-sm text-gray-700">{note.content}</p>
                            <button
                              onClick={() => {
                                setActiveNote(note);
                                setNoteText(note.content);
                              }}
                              className="text-gray-400 hover:text-gray-600"
                            >
                              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 mb-4">No notes for this page</p>
                )}
                
                {/* Add note form */}
                <div className="mt-4">
                  <textarea
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Add a note for this page..."
                    className="w-full p-2 border border-gray-300 rounded-md text-sm"
                    rows={3}
                  />
                  <div className="flex justify-end mt-2">
                    {activeNote && (
                      <button
                        onClick={() => {
                          setActiveNote(null);
                          setNoteText('');
                        }}
                        className="text-sm text-gray-500 mr-2"
                      >
                        Cancel
                      </button>
                    )}
                    <button
                      onClick={handleAddNote}
                      disabled={!noteText.trim()}
                      className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                    >
                      <Save className="h-4 w-4 mr-1" />
                      {activeNote ? 'Update' : 'Save'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}