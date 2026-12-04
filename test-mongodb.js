
require("@next/env").loadEnvConfig(process.cwd());

const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI?.trim();

async function testConnection() {
  if (!uri) {
    throw new Error("MONGODB_URI is missing from .env.local");
  }

  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 15000,
    connectTimeoutMS: 10000,
  });

  try {
    console.log("Testing MongoDB connection...");
    console.log("Driver version:", require("mongodb/package.json").version);

    await client.connect();
    await client.db("admin").command({ ping: 1 });

    console.log("MongoDB connected and ping succeeded.");
  } catch (error) {
    console.error("\nMongoDB connection failed.");
    console.error("Error name:", error.name);
    console.error("Error code:", error.code);
    console.error("Message:", error.message);

    if (error.cause) {
      console.error("Underlying cause:", error.cause.message);
      console.error("Cause code:", error.cause.code);
    }

    if (error.reason) {
      console.error("Server selection reason:");
      console.dir(error.reason, { depth: 3 });
    }
  } finally {
    await client.close().catch(() => {});
  }
}

testConnection().catch((error) => {
  console.error("Unexpected error:", error);
  process.exitCode = 1;
});
