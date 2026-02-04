'use client';

import { useEffect, useState } from 'react';
import BookTable from './BookTable';
import BookModal from './BookModal';
import { Book } from '../types/backend';




export default function BooksPage() {
    const [books, setBooks] = useState<Book[]>([]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBook, setEditingBook] = useState<Book | null>(null);

    useEffect(() => {
        const fetchBooks = async () => {
            const res = await fetch('http://localhost:8000/blogs');
            const data = await res.json();
            setBooks(data);
        }
        fetchBooks();
    }, []);

    const handleAddBook = () => {
        setEditingBook(null);
        setIsModalOpen(true);
    };

    const handleEditBook = (book: Book) => {
        setEditingBook(book);
        setIsModalOpen(true);
    };

    const handleDeleteBook = (id: number) => {
        const deleteBook = async () => {
            await fetch(`http://localhost:8000/blogs/${id}`, {
                method: 'DELETE',
            });
        }
        if (window.confirm('Are you sure you want to delete this book?')) {
            deleteBook();
            setBooks(books.filter((book) => book.id !== id));
        }
    };

    const handleSaveBook = (book: Book) => {
        const updateBook = async () => {
            await fetch(`http://localhost:8000/blogs/${book.id}`, {
                method:  'PUT', 
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title: book.title,
                    author: book.author,
                    content: book.content,
                }),
            });
        };

        const addBook = async () => {
            await fetch('http://localhost:8000/blogs', {
                method:  'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title: book.title, 
                    author: book.author,
                    content: book.content,
                }),
            });
        }

        if (editingBook) {
            // Update existing book
            updateBook();
            setBooks(books.map((b) => (b.id === book.id ? book : b)));
        } else {
            // Add new book
            addBook();
            book.id = books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1;
            setBooks([...books, book]);

        }
        setIsModalOpen(false);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingBook(null);
    };

    return (
        <div className="max-w-6xl mx-auto px-5 py-10 md:px-8 md:py-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 mb-10">
                <h1 className="text-4xl font-bold text-gray-800">Book Management</h1>
                <button
                    onClick={handleAddBook}
                    className="w-full md:w-auto bg-green-500 hover:bg-green-600 active:scale-95 text-white font-semibold py-3 px-6 rounded-md transition-all duration-300"
                >
                    + Add Book
                </button>
            </div>

            <BookTable
                books={books}
                onEdit={handleEditBook}
                onDelete={handleDeleteBook}
            />

            {isModalOpen && (
                <BookModal
                    book={editingBook}
                    onSave={handleSaveBook}
                    onClose={handleCloseModal}
                />
            )}
        </div>
    );
}
