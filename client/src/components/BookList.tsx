import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_BOOKS } from '../graphql/queries';
import { BookCard } from './BookCard';
import '../styles/BookList.css';

export const BookList: React.FC = () => {
  const { loading, error, data } = useQuery(GET_BOOKS);

  if (loading) return <div className="loading">Loading books...</div>;
  if (error) return <div className="error">Error: {error.message}</div>;

  return (
    <div className="book-list">
      <h2>Book Reviews</h2>
      <div className="books-grid">
        {data.books.map((book: any) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};