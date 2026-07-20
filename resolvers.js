const { GraphQLError } = require('graphql');
const validator = require('validator');
const db = require('./db');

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

            try {
                const info = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)').run(name, email);
                return { id: String(info.lastInsertRowid), name, email };
            } catch (err) {
                if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
                    throw new GraphQLError('Email already exists', {
                        extensions: { code: 'BAD_USER_INPUT' },
                    });
                }
                throw err;
            }
        },
        deleteUser: (_, { id }) => {
            const info = db.prepare('DELETE FROM users WHERE id = ?').run(id);
            return info.changes > 0;
        },
    },
};

module.exports = resolvers;