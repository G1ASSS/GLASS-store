import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { existsSync } from "fs";
import { createClient } from "@supabase/supabase-js";
import { requireAdmin } from "@/lib/auth-guards";

const ALLOWED_IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

export async function POST(request: Request) {
  try {
    const authResult = await requireAdmin();
    if (authResult.error) return authResult.error;

    const formData = await request.formData();
    const singleFile = formData.get("file");
    const multiFiles = formData.getAll("files");
    const files = (singleFile instanceof File ? [singleFile] : multiFiles).filter(
      (f): f is File => f instanceof File
    );

    if (files.length === 0) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    for (const file of files) {
      if (!ALLOWED_IMAGE_TYPES[file.type]) {
        return NextResponse.json(
          { error: "Invalid file type. Only JPEG, PNG, WEBP, and GIF images are allowed." },
          { status: 400 }
        );
      }
      if (file.size > MAX_SIZE_BYTES) {
        return NextResponse.json(
          { error: "File too large. Maximum size is 5MB." },
          { status: 400 }
        );
      }
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    const urls: string[] = [];

    if (supabaseUrl && supabaseKey) {
      const supabase = createClient(supabaseUrl, supabaseKey);
      for (const file of files) {
        const ext = ALLOWED_IMAGE_TYPES[file.type];
        const filename = `${crypto.randomUUID()}.${ext}`;
        const { error } = await supabase.storage
          .from("products")
          .upload(filename, file, {
            contentType: file.type,
            cacheControl: "31536000",
            upsert: false,
          });
        if (error) {
          return NextResponse.json({ error: error.message }, { status: 500 });
        }
        const { data } = supabase.storage.from("products").getPublicUrl(filename);
        urls.push(data.publicUrl);
      }
    } else {
      const uploadDir = join(process.cwd(), "public", "uploads");
      if (!existsSync(uploadDir)) {
        await mkdir(uploadDir, { recursive: true });
      }
      for (const file of files) {
        const ext = ALLOWED_IMAGE_TYPES[file.type];
        const filename = `${crypto.randomUUID()}.${ext}`;
        const buffer = Buffer.from(await file.arrayBuffer());
        await writeFile(join(uploadDir, filename), buffer);
        urls.push(`/uploads/${filename}`);
      }
    }

    return NextResponse.json({
      success: true,
      url: urls[0],
      urls,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to upload file",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
