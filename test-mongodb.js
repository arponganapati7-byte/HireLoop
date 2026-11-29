
const { MongoClient } = require("mongodb");

const originalUri = process.env.MONGODB_URI;

async function testConnection() {
  if (!originalUri) {
    throw new Error("MONGODB_URI is missing");
  }

  // Extract credentials and options without displaying them.
  const match = originalUri.match(
    /^mongodb:\/\/([^@]+@)?([^/]+)(\/[^?]*)?(\?.*)?$/
  );

  if (!match) {
    throw new Error(
      "This test requires the standard mongodb:// connection string."
    );
  }

  const [, credentials = "", , database = "/", options = ""] = match;

  const uri =
    `mongodb://${credentials}` +
    "ac-xclpyt4-shard-00-01.sqzfd5r.mongodb.net:27017" +
    database +
    (options ? `${options}&directConnection=true` : "?directConnection=true");

  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 15000,
  });

  try {
    await client.connect();
    console.log("MongoDB connected to shard 00-01!");

    await client.db("admin").command({ ping: 1 });
    console.log("Ping successful!");
  } catch (error) {
    console.error("MongoDB test failed:", error.message);
  } finally {
    await client.close().catch(() => {});
  }
}

testConnection();