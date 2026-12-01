"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { X, Upload, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Product } from "@/types/product";

interface ProductFormProps {
  product?: Product;
  onClose: () => void;
  onSave: (product: Partial<Product>) => Promise<void>;
}

export function ProductForm({ product, onClose, onSave }: ProductFormProps) {
  const [loading, setLoading] = useState(false);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [formData, setFormData] = useState({
    title: product?.title || "",
    description: product?.description || "",
    brand: product?.brand || "",
    category: product?.category || "Electronics",
    priceUSD: product?.priceUSD || 0,
    rating: product?.rating || 0,
    reviewCount: product?.reviewCount || 0,
    inStock: product?.inStock ?? true,
    isFeatured: product?.isFeatured || false,
    badge: product?.badge || "",
    tags: product?.tags?.join(", ") || "",
    images: product?.images || [], // Added image memory
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const productData: Partial<Product> = {
        ...formData,
        tags: formData.tags.split(",").map((t) => t.trim()).filter(Boolean),
        badge: (formData.badge as "new" | "bestseller" | "limited" | "sale") || undefined,
      };

      await onSave(productData);
      onClose();
    } catch (error) {
      console.error("Failed to save product:", error);
      alert("Failed to save product. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-modal-bg)] p-6 shadow-[var(--g1-shadow-card)]"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[var(--g1-text)]">
            {product ? "Edit Product" : "Add New Product"}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--g1-text-muted)] hover:bg-[var(--g1-badge-bg)] hover:text-[var(--g1-text)]"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--g1-text)]">
              Product Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-2.5 text-sm text-[var(--g1-text)] outline-none transition-colors focus:border-[#c8a97e]/30"
              placeholder="Apple AirPods Pro (2nd Generation)"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--g1-text)]">
              Description *
            </label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-2.5 text-sm text-[var(--g1-text)] outline-none transition-colors focus:border-[#c8a97e]/30"
              placeholder="Product description..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--g1-text)]">
                Brand *
              </label>
              <input
                type="text"
                required
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                className="w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-2.5 text-sm text-[var(--g1-text)] outline-none transition-colors focus:border-[#c8a97e]/30"
                placeholder="Apple"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--g1-text)]">
                Category *
              </label>
              <select
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-2.5 text-sm text-[var(--g1-text)] outline-none transition-colors focus:border-[#c8a97e]/30"
              >
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
                <option value="Beauty">Beauty</option>
                <option value="Accessories">Accessories</option>
                <option value="Home">Home</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--g1-text)]">
                Price (USD) *
              </label>
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={formData.priceUSD}
                onChange={(e) => setFormData({ ...formData, priceUSD: parseFloat(e.target.value) })}
                className="w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-2.5 text-sm text-[var(--g1-text)] outline-none transition-colors focus:border-[#c8a97e]/30"
                placeholder="249.00"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--g1-text)]">
                Badge
              </label>
              <select
                value={formData.badge}
                onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                className="w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-2.5 text-sm text-[var(--g1-text)] outline-none transition-colors focus:border-[#c8a97e]/30"
              >
                <option value="">None</option>
                <option value="new">New</option>
                <option value="bestseller">Bestseller</option>
                <option value="limited">Limited</option>
                <option value="sale">Sale</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--g1-text)]">
              Tags (comma-separated)
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              className="w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-2.5 text-sm text-[var(--g1-text)] outline-none transition-colors focus:border-[#c8a97e]/30"
              placeholder="wireless, premium, noise-cancelling"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--g1-text)]">
              Product Images/Videos
            </label>
            <div className="text-xs text-[var(--g1-text-subtle)] mb-2">
              Upload product images or short clips (max 5)
            </div>
            
            {formData.images.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-3">
                {formData.images.map((url, i) => (
                  <div key={i} className="relative h-20 w-20 overflow-hidden rounded-lg border border-[var(--g1-border)]">
                    {url.match(/\.(mp4|webm|ogg|mov)$/i) ? (
                      <video src={url} className="h-full w-full object-cover" muted loop autoPlay playsInline />
                    ) : (
                      <Image src={url} alt="Product media" fill className="object-cover" />
                    )}
                    <button
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, images: prev.images.filter((_, idx) => idx !== i) }))}
                      className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {formData.images.length < 5 && (
              <div
                onClick={() => {
                  if (!uploadingMedia) {
                    const el = document.getElementById("product-media-upload");
                    if (el) el.click();
                  }
                }}
                className={`w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-[var(--g1-border)] p-6 text-center transition-colors cursor-pointer ${uploadingMedia ? "bg-[var(--g1-card-bg-hover)] opacity-50" : "hover:bg-[var(--g1-card-bg-hover)] focus:ring-2 focus:ring-[#c8a97e]/40"}`}
              >
                <input
                  id="product-media-upload"
                  type="file"
                  accept="image/png, image/jpeg, image/webp, image/gif, video/mp4, video/webm, video/quicktime"
                  className="hidden"
                  onChange={async (e) => {
                    if (!e.target.files || e.target.files.length === 0) return;
                    const file = e.target.files[0];
                    if (file.size > 15 * 1024 * 1024) {
                      alert("File size exceeds 15MB limit.");
                      return;
                    }
                    
                    setUploadingMedia(true);
                    try {
                      const uploadData = new FormData();
                      uploadData.append("file", file);

                      const res = await fetch("/api/admin/upload", {
                        method: "POST",
                        body: uploadData,
                      });

                      const result = await res.json();
                      if (!res.ok) throw new Error(result.error || "Upload failed");

                      setFormData((prev) => ({ ...prev, images: [...prev.images, result.url] }));
                    } catch (error) {
                      alert(
                        "Failed to upload media to Supabase: " +
                          (error instanceof Error ? error.message : "Unknown error")
                      );
                    } finally {
                      setUploadingMedia(false);
                      e.target.value = "";
                    }
                  }}
                />
                
                {uploadingMedia ? (
                  <>
                    <Loader2 size={24} className="mx-auto mb-2 animate-spin text-[#c8a97e]" />
                    <p className="text-sm font-medium text-[var(--g1-text)]">Uploading to Supabase...</p>
                  </>
                ) : (
                  <>
                    <Upload size={24} className="mx-auto mb-2 text-[var(--g1-text-faint)]" />
                    <p className="text-sm font-medium text-[var(--g1-text)]">Click to upload media</p>
                    <p className="text-xs text-[var(--g1-text-subtle)] mt-1">JPEG, PNG, WEBP, MP4 (Max 15MB)</p>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.inStock}
                onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                className="h-4 w-4 rounded border-[var(--g1-border)] bg-[var(--g1-input-bg)] text-[#c8a97e] focus:ring-[#c8a97e]/20"
              />
              <span className="text-sm text-[var(--g1-text)]">In Stock</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.isFeatured}
                onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                className="h-4 w-4 rounded border-[var(--g1-border)] bg-[var(--g1-input-bg)] text-[#c8a97e] focus:ring-[#c8a97e]/20"
              />
              <span className="text-sm text-[var(--g1-text)]">Featured</span>
            </label>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              className="flex-1"
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              className="flex-1"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Product"
              )}
            </Button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
