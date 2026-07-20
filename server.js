const { ApolloServer } = require('@apollo/server');
const { startStandaloneServer } = require('@apollo/server/standalone');
const db = require('./db');
const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Query {
    users: [User!]!
  }

  type Mutation {
    addUser(name: String!, email: String!): User!
  }
`;

const resolvers = {
  Query: {
    users: () => db.prepare('SELECT * FROM users').all(),
  },
  Mutation: {
    addUser: (_, { name, email }) => {
      const info = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)').run(name, email);
      return { id: String(info.lastInsertRowid), name, email };
    },
  },
};

const server = new ApolloServer({ typeDefs, resolvers });

startStandaloneServer(server, {
  listen: { port: 4000 },
}).then(({ url }) => {
  console.log(`Server ready ${url}`);
});
