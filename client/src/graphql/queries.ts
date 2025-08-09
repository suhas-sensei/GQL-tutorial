import { gql } from '@apollo/client';

export const GET_BOOKS = gql`
  query GetBooks {
    books {
      id
      title
      author
      description
      averageRating
      reviews {
        id
        reviewer
        rating
        comment
        createdAt
      }
    }
  }
`;

export const ADD_REVIEW = gql`
  mutation AddReview($bookId: ID!, $reviewer: String!, $rating: Int!, $comment: String!) {
    addReview(bookId: $bookId, reviewer: $reviewer, rating: $rating, comment: $comment) {
      id
      reviewer
      rating
      comment
      createdAt
    }
  }
`;