# 🛝 GraphQL playground

Simple fullstack app for interview prep and GraphQL practice.

## 📦 Tech stack

### Frontend

- Apollo Client
- GraphQL Code Generator
- React 19
- Tailwind CSS
- TypeScript
- Vite

### Backend

- Apollo Server
- Express
- GraphQL
- MongoDB + Mongoose
- Node.js
- TypeScript

### Dev Tools

- ESLint
- ts-node-dev

## 🚀 How to run it?

1. Clone repo
2. Install dependencies
3. Run MongoDB

   ```sh
   docker run -d -p 27017:27017 --name mongodb mongo:latest
   ```

4. Run server

   ```sh
   cd server
   pnpm dev
   ```

5. Open a new terminal and generate types (re-run after schema changes)

   ```sh
   cd client
   pnpm codegen
   ```

6. Run client

   ```sh
   pnpm dev
   ```

7. App runs on [http://localhost:3000](http://localhost:3000).
