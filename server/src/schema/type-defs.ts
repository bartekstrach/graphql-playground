export const typeDefs = `#graphql
  type User {
    id: ID!
    firstName: String!
    username: String!
    email: String!
    age: Int
    createdAt: String!
  }

  input UserInput {
    firstName: String!
    username: String!
    email: String!
    age: Int
  }

  type Query {
    users: [User!]!
    user(id: ID!): User
  }

  type Mutation {
    createUser(user: UserInput!): User!
    deleteUser(id: ID!): Boolean!
  }
`;
