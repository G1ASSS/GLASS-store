import { MongoClient } from 'mongodb';
async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return;
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db('test'); // Wait! MONGODB URI in .env might default to 'test' DB instead of 'g1ass'
  const allDbs = await client.db().admin().listDatabases();
  console.log("Databases:", allDbs.databases.map(d => d.name));
  
  // Try 'test' database
  const count = await client.db('test').collection('products').countDocuments();
  console.log("Products in 'test' DB:", count);
  
  const products = await client.db('test').collection('products').find({}).limit(5).toArray();
  for (const p of products) {
    if (p.brand === "Shopee Import" || p.source === "shopee") {
       console.log(`Title: ${p.title}`);
       console.log(`Images length: ${p.images?.length}, first: ${p.images?.[0]}`);
    }
  }

  await client.close();
}
main().catch(console.error);
