export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  reviews: Review[];
}

export interface Review {
  id: string;
  bookId: string;
  reviewer: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export let books: Book[] = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    description: 'A classic American novel set in the 1920s.',
    reviews: [
      {
        id: '1',
        bookId: '1',
        reviewer: 'John Doe',
        rating: 5,
        comment: 'Absolutely fantastic! A masterpiece of American literature.',
        createdAt: new Date().toISOString()
      }
    ]
  },
  {
    id: '2',
    title: '1984',
    author: 'George Orwell',
    description: 'A dystopian social science fiction novel.',
    reviews: [
      {
        id: '2',
        bookId: '2',
        reviewer: 'Jane Smith',
        rating: 4,
        comment: 'Thought-provoking and terrifyingly relevant.',
        createdAt: new Date().toISOString()
      }
    ]
  }
];