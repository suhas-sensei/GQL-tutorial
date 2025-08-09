import { gql } from 'apollo-server-express';

export const typeDefs = gql`
  type Book {
    id: ID!
    title: String!
    author: String!
    description: String!
    reviews: [Review!]!
    averageRating: Float
  }

  type Review {
    id: ID!
    bookId: ID!
    reviewer: String!
    rating: Int!
    comment: String!
    createdAt: String!
  }

  type Query {
    books: [Book!]!
    book(id: ID!): Book
    reviews: [Review!]!
  }

  type Mutation {
    addReview(bookId: ID!, reviewer: String!, rating: Int!, comment: String!): Review!
  }
`;