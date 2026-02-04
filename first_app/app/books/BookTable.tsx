'use client';

import { Book } from '../types/backend';

interface BookTableProps {
  books: Book[];
  onEdit: (book: Book) => void;
  onDelete: (id: number) => void;
}

export default function BookTable({ books, onEdit, onDelete }: BookTableProps) {
  return (
    <div className="rounded-lg shadow-md overflow-hidden bg-white">
      <table className="w-full text-sm md:text-base">
        <thead>
          <tr className="bg-gray-100 border-b-2 border-gray-300">
            <th className="text-left px-4 py-4 font-semibold text-gray-800">ID</th>
            <th className="text-left px-4 py-4 font-semibold text-gray-800">Title</th>
            <th className="text-left px-4 py-4 font-semibold text-gray-800">Author</th>
            <th className="text-left px-4 py-4 font-semibold text-gray-800 hidden md:table-cell">Content</th>
            <th className="text-left px-4 py-4 font-semibold text-gray-800">Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.length > 0 ? (
            books.map((book) => (
              <tr key={book.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-gray-700">{book.id}</td>
                <td className="px-4 py-3 text-gray-700 font-medium">{book.title}</td>
                <td className="px-4 py-3 text-gray-700">{book.author}</td>
                <td className="px-4 py-3 text-gray-600 max-w-xs truncate hidden md:table-cell">
                  {book.content}
                </td>
                <td className="px-4 py-3 flex flex-col md:flex-row gap-2">
                  <button
                    onClick={() => onEdit(book)}
                    className="bg-blue-500 hover:bg-blue-600 active:scale-95 text-white font-semibold py-2 px-3 rounded transition-all duration-300 text-sm flex-1 md:flex-none"
                    title="Sửa"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => onDelete(book.id)}
                    className="bg-red-500 hover:bg-red-600 active:scale-95 text-white font-semibold py-2 px-3 rounded transition-all duration-300 text-sm flex-1 md:flex-none"
                    title="Xóa"
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center text-gray-500 italic py-10">
                No books available. Please add a new book!
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
