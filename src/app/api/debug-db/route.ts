import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";
import { requireAdmin } from "@/lib/auth-guards";

export const dynamic = "force-dynamic";

export async function GET() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const authResult = await requireAdmin();
  if (authResult.error) return authResult.error;

  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      return NextResponse.json({ error: "MONGODB_URI is not set" }, { status: 500 });
    }
    const client = new MongoClient(uri);
    await client.connect();

    const dbsToCheck = [
      "test",
      process.env.MONGODB_DB_NAME || "",
      (process.env.MONGODB_DB_NAME || "").trim(),
      "g1ass_catalog",
    ];

    const results: Array<{ dbPath: string; collections: Record<string, number> }> = [];

    for (const d of dbsToCheck) {
      if (!d) continue;
      const db = client.db(d);
      const cols = await db.listCollections().toArray();
      const counts: Record<string, number> = {};
      for (const col of cols) {
        counts[col.name] = await db.collection(col.name).countDocuments();
      }
      results.push({
        dbPath: JSON.stringify(d),
        collections: counts,
      });
    }

    await client.close();

    return NextResponse.json({
      checking: results,
      db_env: process.env.MONGODB_DB_NAME,
      coll_env: process.env.MONGODB_CATALOG_COLLECTION,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Database check failed" },
      { status: 500 }
    );
  }
}
