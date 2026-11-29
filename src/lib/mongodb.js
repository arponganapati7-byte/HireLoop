
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Missing MONGODB_URI in .env.local");
}

const options = {};

let client;

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClient) {
    global._mongoClient = new MongoClient(uri, options);
  }

  client = global._mongoClient;
} else {
  client = new MongoClient(uri, options);
}

const db = client.db(process.env.MONGODB_DB_NAME || "hireloop");

export { client, db };
