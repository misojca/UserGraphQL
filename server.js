const { ApolloServer } = require('@apollo/server');
const { startStandaloneServer } = require('@apollo/server/standalone');
const db = require('./db');
const validator = require('validator');
const { GraphQLError } = require('graphql');
const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Query {
    users(name: String, email: String): [User!]!
  }

  type Mutation {
    addUser(name: String!, email: String!): User!
    deleteUser(id: ID!): Boolean!
  }
`;

const resolvers = {
  Query: {
    users: (_, { name, email }) => {
    let query = 'SELECT * FROM users WHERE 1=1';
    const params = [];

    if (name) {
        query += ' AND name LIKE ?';
        params.push(`%${name}%`);
    }
    if (email) {
        query += ' AND email LIKE ?';
        params.push(`%${email}%`);
    }

    return db.prepare(query).all(...params);
    },
  },
  Mutation: {
    addUser: (_, { name, email }) => {
    if (!validator.isEmail(email)) {
        throw new GraphQLError('Invalid email address', {
        extensions: { code: 'BAD_USER_INPUT' },
        });
    }

    const info = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)').run(name, email);
    return { id: String(info.lastInsertRowid), name, email };
    },
    deleteUser: (_, { id }) => {
    const info = db.prepare('DELETE FROM users WHERE id = ?').run(id);
    return info.changes > 0;
        },
    },
};

const server = new ApolloServer({ typeDefs, resolvers });

startStandaloneServer(server, {
  listen: { port: 4000 },
}).then(({ url }) => {
  console.log(`Server ready ${url}`);
});
