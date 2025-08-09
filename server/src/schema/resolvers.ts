import { books, Review } from '../data/books';

export const resolvers = {
  Query: {
    books: () => books,
    book: (_: any, { id }: { id: string }) => books.find(book => book.id === id),
    reviews: () => books.flatMap(book => book.reviews)
  },

  Mutation: {
    addReview: (_: any, { bookId, reviewer, rating, comment }: { 
      bookId: string; 
      reviewer: string; 
      rating: number; 
      comment: string; 
    }) => {
      const book = books.find(b => b.id === bookId);
      if (!book) {
        throw new Error('Book not found');
      }

      const newReview: Review = {
        id: Date.now().toString(),
        bookId,
        reviewer,
        rating,
        comment,
        createdAt: new Date().toISOString()
      };

      book.reviews.push(newReview);
      return newReview;
    }
  },

  Book: {
    averageRating: (book: any) => {
      if (book.reviews.length === 0) return 0;
      const sum = book.reviews.reduce((acc: number, review: Review) => acc + review.rating, 0);
      return sum / book.reviews.length;
    }
  }
};