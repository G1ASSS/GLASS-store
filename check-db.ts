import { MongoClient } from "mongodb";

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is required");
  }
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db((process.env.MONGODB_DB_NAME || "g1ass_catalog").trim());
  const collection = db.collection((process.env.MONGODB_CATALOG_COLLECTION || "products").trim());
  const count = await collection.countDocuments();
  console.log("Products count:", count);
  const docs = await collection.find({}).limit(10).toArray();
  console.log("Sample docs:", docs);
  await client.close();
}
main();
