import { MongoClient } from 'mongodb';
async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return;
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db(process.env.MONGODB_DB_NAME || "g1ass_catalog");
  const products = await db.collection("products").find({ source: "shopee" }).sort({ createdAt: -1 }).limit(5).toArray();
  for (const p of products) {
    console.log(`Title: ${p.title}`);
    console.log(`Images: ${JSON.stringify(p.images)}`);
  }
  await client.close();
}
main().catch(console.error);
