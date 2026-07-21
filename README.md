# GraphQL User API

A simple GraphQL API for managing users (registration and listing users), built with Apollo Server.

## Technologies Used

- **Node.js** — runtime environment
- **Apollo Server** (`@apollo/server`) — GraphQL server
- **GraphQL** — schema definition and query language
- **better-sqlite3** — SQLite database for storing users
- **validator** — email address validation

## Features

- `users(name, email)` — returns a list of users, optionally filtered by name and/or email (partial match)
- `addUser(name, email)` — adds a new user (with email format validation and duplicate email prevention)
- `deleteUser(id)` — deletes a user by ID, returns `true`/`false` depending on whether the user existed

## Getting Started

1. Clone the repository:
   ```
   git clone https://github.com/misojca/UserGraphQL.git
   cd UserGraphQL
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Start the server:
   ```
   node server.js
   ```
4. The server will be available at `http://localhost:4000`. Open that link in your browser — it will open **Apollo Sandbox**, where you can test queries and mutations.

## Example Queries

**Add a user:**
```graphql
mutation {
  addUser(name: "Tom", email: "tom123@gmail.com") {
    id
    name
    email
  }
}
```

**Get all users:**
```graphql
query {
  users {
    id
    name
    email
  }
}
```

**Filter users by name:**
```graphql
query {
  users(name: "tom") {
    id
    name
    email
  }
}
```

**Filter users by email:**
```graphql
query {
  users(email: "tom123") {
    id
    name
    email
  }
}
```

**Delete a user:**
```graphql
mutation {
  deleteUser(id: "1")
}
```