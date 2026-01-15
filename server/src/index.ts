import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";

import { resolvers } from "./resolvers/user-resolvers";
import { typeDefs } from "./schema/type-defs";

const app = express();
const PORT = 4000;

mongoose.connect("mongodb://localhost:27017/usermanager");

const server = new ApolloServer({ typeDefs, resolvers });

async function startServer() {
  await server.start();

  app.use(cors());
  app.use(express.json());
  app.use("/graphql", expressMiddleware(server));

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}/graphql`);
  });
}

startServer();
