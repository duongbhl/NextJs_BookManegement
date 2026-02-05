'use client';

import { useEffect, useState } from 'react';
import BookTable from './BookTable';
import BookModal from './BookModal';
import { Book } from '../types/backend';
import { getBooks, createBook, updateBook, deleteBook } from '@/services/bookService';




export default function BooksPage() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBook, setEditingBook] = useState<Book | null>(null);

    useEffect(() => { 
        setLoading(true);
        const fetchBooks = async () => {
            try {
                const data = await getBooks();
                console.log('Books fetched:', data);
                setBooks(data || []);
            } catch (error) {
                console.error('Error fetching books:', error);
                setBooks([]);
            } finally {
                setLoading(false);
            }
        };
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
        if (window.confirm('Are you sure you want to delete this book?')) {
            const remove = async () => {
                try {
                    await deleteBook(id.toString());
                    setBooks(books.filter((book) => book.id !== id));
                } catch (error) {
                    console.error('Error deleting book:', error);
                }
            };
            remove();
        }
    };

    const handleSaveBook = async (book: Book) => {
        try {
            if (editingBook) {
                // Update existing book
                await updateBook(book.id.toString(), book);
                setBooks(books.map((b) => (b.id === book.id ? book : b)));
            } else {
                // Add new book - remove ID to let Supabase auto-generate
                const { id, ...bookWithoutId } = book;
                const newBook = await createBook(bookWithoutId);
                if (newBook) {
                    setBooks([...books, newBook]);
                }
            }
            setIsModalOpen(false);
        } catch (error) {
            console.error('Error saving book:', error);
            alert('Error saving book: ' + (error instanceof Error ? error.message : 'Unknown error'));
        }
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

            {loading ? (
                <div className="flex justify-center items-center py-20">
                    <div className="text-lg text-gray-600">Loading books...</div>
                </div>
            ) : (
                <>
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
                </>
            )}
        </div>
    );
}
