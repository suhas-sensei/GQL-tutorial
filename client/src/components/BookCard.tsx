import React, { useState } from 'react';
import { AddReview } from './AddReview';
import '../styles/BookCard.css';

interface Review {
  id: string;
  reviewer: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  averageRating: number;
  reviews: Review[];
}

interface BookCardProps {
  book: Book;
}

export const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const [showAddReview, setShowAddReview] = useState(false);

  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p className="author">by {book.author}</p>
      <p className="description">{book.description}</p>
      <p className="rating">
        Average Rating: {book.averageRating ? book.averageRating.toFixed(1) : 'No ratings'} ⭐
      </p>
      
      <div className="reviews-section">
        <h4>Reviews ({book.reviews.length})</h4>
        {book.reviews.map((review) => (
          <div key={review.id} className="review">
            <div className="review-header">
              <strong>{review.reviewer}</strong>
              <span className="rating">{review.rating}⭐</span>
            </div>
            <p>{review.comment}</p>
            <small>{new Date(review.createdAt).toLocaleDateString()}</small>
          </div>
        ))}
      </div>

      <button 
        className="add-review-btn"
        onClick={() => setShowAddReview(!showAddReview)}
      >
        {showAddReview ? 'Cancel' : 'Add Review'}
      </button>

      {showAddReview && (
        <AddReview 
          bookId={book.id} 
          onReviewAdded={() => setShowAddReview(false)} 
        />
      )}
    </div>
  );
};