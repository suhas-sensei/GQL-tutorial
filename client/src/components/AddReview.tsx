import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { ADD_REVIEW, GET_BOOKS } from '../graphql/queries';
import '../styles/AddReview.css';

interface AddReviewProps {
  bookId: string;
  onReviewAdded: () => void;
}

export const AddReview: React.FC<AddReviewProps> = ({ bookId, onReviewAdded }) => {
  const [reviewer, setReviewer] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const [addReview, { loading }] = useMutation(ADD_REVIEW, {
    refetchQueries: [{ query: GET_BOOKS }],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await addReview({
        variables: {
          bookId,
          reviewer,
          rating,
          comment,
        },
      });
      
      setReviewer('');
      setRating(5);
      setComment('');
      onReviewAdded();
    } catch (error) {
      console.error('Error adding review:', error);
    }
  };

  return (
    <form className="add-review-form" onSubmit={handleSubmit}>
      <h4>Add Your Review</h4>
      
      <div className="form-group">
        <label htmlFor="reviewer">Your Name:</label>
        <input
          type="text"
          id="reviewer"
          value={reviewer}
          onChange={(e) => setReviewer(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="rating">Rating:</label>
        <select
          id="rating"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
        >
          {[1, 2, 3, 4, 5].map(num => (
            <option key={num} value={num}>{num} Star{num !== 1 ? 's' : ''}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="comment">Comment:</label>
        <textarea
          id="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
          required
        />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? 'Adding Review...' : 'Add Review'}
      </button>
    </form>
  );
};