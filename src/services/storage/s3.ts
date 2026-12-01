/**
 * G1ASS Storage Service
 * AWS S3 + Cloudflare CDN for global image delivery
 */

export interface UploadConfig {
  bucket: string;
  region: string;
  cdnDomain: string;
  maxFileSizeMB: number;
  allowedTypes: string[];
}

export const storageConfig: UploadConfig = {
  bucket: process.env.AWS_S3_BUCKET ?? "g1ass-store-assets",
  region: process.env.AWS_REGION ?? "ap-southeast-1",
  cdnDomain: process.env.CDN_DOMAIN ?? "cdn.g1ass.store",
  maxFileSizeMB: 10,
  allowedTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
};

export function getCDNUrl(key: string): string {
  return `https://${storageConfig.cdnDomain}/${key}`;
}

// TODO: Implement S3 upload with presigned URLs
// TODO: Image optimization pipeline (resize, WebP/AVIF conversion)
// TODO: Cloudflare cache invalidation
