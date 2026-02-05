'use client';

import { useState } from 'react';
import { Book } from '../types/backend';

interface BookModalProps {
  book: Book | null;
  onSave: (book: Book) => void;
  onClose: () => void;
}

export default function BookModal({ book, onSave, onClose }: BookModalProps) {
  const [formData, setFormData] = useState<Omit<Book, 'id'>>({
    title: book?.title || '',
    author: book?.author || '',
    content: book?.content || '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.author.trim() || !formData.content.trim()) {
      alert('Please fill in all required fields.');
      return;
    }

    const bookToSave = book
      ? { ...book, ...formData }
      : ({ ...formData, id: 0 } as unknown as Book);

    onSave(bookToSave);
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex justify-between items-center px-6 py-5 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">
            {book ? 'Edit Book Information' : 'Add New Book'}
          </h2>
          <button
            onClick={onClose}
            className="bg-transparent hover:bg-gray-100 text-gray-500 hover:text-gray-800 w-8 h-8 rounded flex items-center justify-center text-2xl transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-6 space-y-5">
          {/* Title Field */}
          <div>
            <label htmlFor="title" className="block text-sm font-semibold text-gray-800 mb-2">
              Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter book title"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-sm"
            />
          </div>

          {/* Author Field */}
          <div>
            <label htmlFor="author" className="block text-sm font-semibold text-gray-800 mb-2">
              Author *
            </label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Enter author name"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-sm"
            />
          </div>

          {/* Content Field */}
          <div>
            <label htmlFor="content" className="block text-sm font-semibold text-gray-800 mb-2">
              Content *
            </label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Enter book content"
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-sm resize-vertical"
            />
          </div>
        </form>

        {/* Modal Footer */}
        <div className="flex gap-3 justify-end px-6 py-4 border-t border-gray-200 bg-gray-50">
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-200 hover:bg-gray-300 active:scale-95 text-gray-800 font-semibold py-2 px-6 rounded-md transition-all duration-300 text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="bg-green-500 hover:bg-green-600 active:scale-95 text-white font-semibold py-2 px-6 rounded-md transition-all duration-300 text-sm"
          >
            {book ? 'Update' : 'Add New'}
          </button>
        </div>
      </div>
    </div>
  );
}
