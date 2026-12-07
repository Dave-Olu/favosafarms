"use client";

import { useRef, useState } from "react";
import { BUILT_IN_IMAGES } from "../../lib/farmAssets";
import { createSupabaseBrowserClient } from "../../lib/supabase/client";

const ALLOWED_IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

const MAX_IMAGE_BYTES = 20 * 1024 * 1024;

async function uploadCmsImageFile(file: File, folder: string): Promise<string> {
  const ext = ALLOWED_IMAGE_TYPES[file.type];
  if (!ext) {
    throw new Error("Please select a JPG, PNG, WebP, or GIF image.");
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error("Image must be 20 MB or smaller.");
  }

  const supabase = createSupabaseBrowserClient();
  const path = `${folder}/${crypto.randomUUID()}${ext}`;
  const { error } = await supabase.storage
    .from("gallery")
    .upload(path, file, { cacheControl: "3600", contentType: file.type });

  if (error) {
    throw new Error(`Upload failed: ${error.message}`);
  }

  return supabase.storage.from("gallery").getPublicUrl(path).data.publicUrl;
}

export function SingleImageField({
  label,
  value,
  onChange,
  folder = "cms",
  helpText,
}: {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  folder?: string;
  helpText?: string;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [error, setError] = useState("");

  async function handleFileSelect(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");
    setIsUploading(true);
    try {
      const publicUrl = await uploadCmsImageFile(file, folder);
      onChange(publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not upload image.");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  return (
    <div className="cms-image-field">
      <div className="cms-image-field-head">
        <span className="cms-image-field-label">{label}</span>
        {helpText && <span className="cms-image-field-help">{helpText}</span>}
      </div>

      <div className="cms-image-field-body">
        <div className="cms-image-thumb-box">
          {value ? (
            <img alt={label} className="cms-image-thumb" src={value} />
          ) : (
            <span className="cms-image-empty-tag">No image</span>
          )}
        </div>

        <div className="cms-image-controls">
          <div className="cms-image-btn-row">
            <input
              ref={fileInputRef}
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="cms-hidden-file-input"
              onChange={handleFileSelect}
              type="file"
            />
            <button
              className="cms-small-btn cms-small-btn--primary"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              type="button"
            >
              {isUploading ? "Uploading…" : value ? "Replace / Upload New" : "+ Upload New Image"}
            </button>

            <button
              className="cms-small-btn"
              onClick={() => setShowPicker((prev) => !prev)}
              type="button"
            >
              {showPicker ? "Hide Farm Library" : "Choose Existing"}
            </button>

            {value && (
              <button
                className="cms-small-btn cms-small-btn--danger"
                onClick={() => onChange("")}
                type="button"
              >
                Remove Image
              </button>
            )}
          </div>

          <input
            aria-label={`${label} URL or path`}
            className="cms-image-url-input"
            onChange={(e) => onChange(e.target.value)}
            placeholder="/Images/example.png or uploaded image URL"
            type="text"
            value={value}
          />
          {error && <p className="cms-action-message is-error">{error}</p>}
        </div>
      </div>

      {showPicker && (
        <div className="cms-asset-picker">
          <p className="cms-asset-picker-title">Select an existing farm image:</p>
          <div className="cms-asset-picker-grid">
            {BUILT_IN_IMAGES.map((asset) => (
              <button
                key={asset.src}
                type="button"
                className={`cms-asset-choice${value === asset.src ? " is-selected" : ""}`}
                onClick={() => {
                  onChange(asset.src);
                  setShowPicker(false);
                }}
              >
                <img alt={asset.label} src={asset.src} />
                <span>{asset.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export type EditableImageItem = {
  src: string;
  alt: string;
  crop?: "left" | "right";
};

export function ImageListEditor({
  title,
  items,
  onChange,
  folder = "cms",
  maxItems,
}: {
  title: string;
  items: EditableImageItem[];
  onChange: (next: EditableImageItem[]) => void;
  folder?: string;
  maxItems?: number;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [error, setError] = useState("");

  const canAddMore = !maxItems || items.length < maxItems;

  async function handleUploadNew(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");
    setIsUploading(true);
    try {
      const publicUrl = await uploadCmsImageFile(file, folder);
      const baseAlt = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
      onChange([...items, { src: publicUrl, alt: baseAlt || "Farm photo" }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not upload image.");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  function handleRemove(index: number) {
    onChange(items.filter((_, idx) => idx !== index));
  }

  function handleUpdateAlt(index: number, alt: string) {
    onChange(items.map((item, idx) => (idx === index ? { ...item, alt } : item)));
  }

  return (
    <div className="cms-image-list-editor">
      <div className="cms-image-list-head">
        <strong>
          {title} ({items.length})
        </strong>
        {canAddMore && (
          <div className="cms-image-btn-row">
            <input
              ref={fileInputRef}
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="cms-hidden-file-input"
              onChange={handleUploadNew}
              type="file"
            />
            <button
              className="cms-small-btn cms-small-btn--primary"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              type="button"
            >
              {isUploading ? "Uploading…" : "+ Upload New Photo"}
            </button>
            <button
              className="cms-small-btn"
              onClick={() => setShowPicker((prev) => !prev)}
              type="button"
            >
              {showPicker ? "Close Library" : "+ Add Existing Photo"}
            </button>
          </div>
        )}
      </div>

      {error && <p className="cms-action-message is-error">{error}</p>}

      {showPicker && (
        <div className="cms-asset-picker">
          <p className="cms-asset-picker-title">Click a photo to add it:</p>
          <div className="cms-asset-picker-grid">
            {BUILT_IN_IMAGES.map((asset) => (
              <button
                key={asset.src}
                type="button"
                className="cms-asset-choice"
                onClick={() => {
                  onChange([...items, { src: asset.src, alt: asset.label }]);
                  setShowPicker(false);
                }}
              >
                <img alt={asset.label} src={asset.src} />
                <span>{asset.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {items.length > 0 ? (
        <div className="cms-image-list-grid">
          {items.map((item, index) => (
            <div className="cms-image-list-card" key={`${item.src}-${index}`}>
              <div className="cms-image-list-preview">
                <img alt={item.alt || "Photo"} src={item.src} />
                <button
                  type="button"
                  className="cms-image-remove-badge"
                  onClick={() => handleRemove(index)}
                  title="Remove existing image"
                  aria-label={`Remove image ${index + 1}`}
                >
                  ✕ Remove
                </button>
              </div>
              <input
                aria-label={`Image ${index + 1} description`}
                className="cms-image-alt-input"
                onChange={(e) => handleUpdateAlt(index, e.target.value)}
                placeholder="Image description (alt text)"
                type="text"
                value={item.alt}
              />
            </div>
          ))}
        </div>
      ) : (
        <p className="cms-empty">No images added yet. Upload a new photo or choose from the farm library.</p>
      )}
    </div>
  );
}
