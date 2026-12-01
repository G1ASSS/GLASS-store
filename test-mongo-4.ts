import { MongoClient } from 'mongodb';

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("No uri");
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db(process.env.MONGODB_DB_NAME || "g1ass_catalog");
  const products = await db.collection("products").find().sort({ createdAt: -1 }).limit(10).toArray();
  for (const p of products) {
    console.log(`Title: ${p.title}`);
    console.log(`Images:`, p.images);
    console.log('---');
  }
  await client.close();
}
main().catch(console.error);
