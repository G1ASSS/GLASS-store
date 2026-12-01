import { MongoClient } from 'mongodb';

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
      console.log('No MONGODB_URI found.');
      return;
  }
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db('g1ass');
  const shopeeProducts = await db.collection('products').find({ source: 'shopee' }).limit(5).toArray();
  
  if (shopeeProducts.length === 0) {
     console.log('No shopee products found.');
  }

  for (const p of shopeeProducts) {
    console.log(`Title: ${p.title}`);
    console.log(`Images: ${JSON.stringify(p.images)}`);
    console.log('---');
  }
  await client.close();
}

main().catch(console.error);
