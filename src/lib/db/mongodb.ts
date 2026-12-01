import { MongoClient, ServerApiVersion } from "mongodb";

declare global {
  var __g1assMongoClient: MongoClient | undefined;
  var __g1assMongoConnectPromise: Promise<MongoClient> | undefined;
}

function getMongoClient(): MongoClient {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not set");
  }
  if (global.__g1assMongoClient) return global.__g1assMongoClient;
  const client = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: false,
      deprecationErrors: false,
    },
    maxPoolSize: 10,
    minPoolSize: 0,
    connectTimeoutMS: 10000,
    socketTimeoutMS: 20000,
    tls: true,
  });
  // Cache client globally in all environments to avoid exhausting connections
  global.__g1assMongoClient = client;
  return client;
}

export function getCatalogDb() {
  return getMongoClient().db((process.env.MONGODB_DB_NAME || "g1ass_catalog").trim());
}

export async function connectMongo() {
  const client = getMongoClient();
  if (!global.__g1assMongoConnectPromise) {
    global.__g1assMongoConnectPromise = client.connect();
  }
  return global.__g1assMongoConnectPromise;
}
