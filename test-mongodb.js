
require("@next/env").loadEnvConfig(process.cwd());

const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI;

async function testConnection() {
  if (!uri) {
    throw new Error("MONGODB_URI is missing");
  }

  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 15000,
  });

  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log("MongoDB connected and ping succeeded.");
  } catch (error) {
    console.error("MongoDB test failed:", error.message);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

testConnection().catch((error) => {
  console.error("MongoDB test failed:", error.message);
  process.exitCode = 1;
});