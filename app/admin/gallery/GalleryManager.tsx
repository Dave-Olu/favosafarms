"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { GalleryDisplayItem } from "../../../lib/cms";
import { createSupabaseBrowserClient } from "../../../lib/supabase/client";

const maxFileSize = 100 * 1024 * 1024;
const mediaTypes: Record<string, { kind: "image" | "video"; extension: string }> = {
  "image/jpeg": { kind: "image", extension: ".jpg" },
  "image/png": { kind: "image", extension: ".png" },
  "image/webp": { kind: "image", extension: ".webp" },
  "image/gif": { kind: "image", extension: ".gif" },
  "video/mp4": { kind: "video", extension: ".mp4" },
  "video/webm": { kind: "video", extension: ".webm" },
};

const gallerySectionLabels: Record<string, string> = {
  recent: "Recently Added",
  farm: "Farm & People",
  poultry: "Poultry",
  catfish: "Catfish",
  products: "Other Farm Products",
  dogs: "Dogs",
};

function MediaPreview({ item }: { item: GalleryDisplayItem }) {
  return item.media_type === "video" ? (
    <video controls preload="metadata" src={item.url}>
      Your browser does not support video playback.
    </video>
  ) : (
    <div
      aria-label={item.alt_text}
      className="cms-gallery-image"
      role="img"
      style={{ backgroundImage: `url("${item.url}")` }}
    />
  );
}

export default function GalleryManager({
  items,
  hasSectionColumn,
}: {
  items: GalleryDisplayItem[];
  hasSectionColumn: boolean;
}) {
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [orderingId, setOrderingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [editMessage, setEditMessage] = useState("");
  const [editMessageItemId, setEditMessageItemId] = useState<string | null>(null);
  const [isEditError, setIsEditError] = useState(false);
  const [editDraft, setEditDraft] = useState({
    altText: "",
    caption: "",
    section: "recent",
  });
  const [sectionFilter, setSectionFilter] = useState<string>("all");

  async function handleMove(item: GalleryDisplayItem, direction: -1 | 1) {
    if (!hasSectionColumn || !/^[0-9a-f-]{36}$/i.test(item.id)) {
      setIsError(true);
      setMessage("Run the latest Supabase migration before sorting gallery items.");
      return;
    }

    setOrderingId(item.id);
    setMessage("");
    setIsError(false);
    try {
      const supabase = createSupabaseBrowserClient();
      const { data: moved, error } = await supabase.rpc("move_gallery_item", {
        p_item_id: item.id,
        p_direction: direction,
      });

      if (error) {
        setIsError(true);
        setMessage(`Could not change gallery order: ${error.message}`);
      } else if (!moved) {
        setMessage(direction < 0 ? "This item is already first in its section." : "This item is already last in its section.");
      } else {
        setMessage("Gallery order updated.");
        router.refresh();
      }
    } catch (error) {
      setIsError(true);
      setMessage(
        `Could not change gallery order: ${error instanceof Error ? error.message : "An unexpected error occurred."}`,
      );
    } finally {
      setOrderingId(null);
    }
  }

  function startEditing(item: GalleryDisplayItem) {
    setEditingId(item.id);
    setEditMessage("");
    setEditMessageItemId(null);
    setIsEditError(false);
    setEditDraft({
      altText: item.alt_text,
      caption: item.caption,
      section: item.section || "recent",
    });
  }

  async function handleEdit(event: FormEvent<HTMLFormElement>, item: GalleryDisplayItem) {
    event.preventDefault();
    const altText = editDraft.altText.trim();
    const caption = editDraft.caption.trim();

    if (altText.length < 3 || altText.length > 240 || caption.length > 500) {
      setIsEditError(true);
      setEditMessageItemId(item.id);
      setEditMessage("Add an image description of 3–240 characters and a caption under 500 characters.");
      return;
    }

    setSavingId(item.id);
    setEditMessage("");
    setIsEditError(false);
    const changes = {
      alt_text: altText,
      caption,
      ...(hasSectionColumn ? { section: editDraft.section } : {}),
    };

    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = /^[0-9a-f-]{36}$/i.test(item.id)
        ? await supabase.from("gallery_items").update(changes).eq("id", item.id)
        : await supabase.from("gallery_items").upsert(
            {
              storage_path: item.storage_path,
              media_type: item.media_type,
              display_order: item.display_order,
              ...changes,
            },
            { onConflict: "storage_path" },
          );

      if (error) {
        setIsEditError(true);
        setEditMessageItemId(item.id);
        setEditMessage(`Could not update gallery details: ${error.message}`);
        return;
      }

      setEditingId(null);
      setEditMessageItemId(item.id);
      setEditMessage("Gallery details updated.");
      router.refresh();
    } catch (error) {
      setIsEditError(true);
      setEditMessageItemId(item.id);
      setEditMessage(
        `Could not update gallery details: ${error instanceof Error ? error.message : "An unexpected error occurred."}`,
      );
    } finally {
      setSavingId(null);
    }
  }

  async function handleDelete(item: GalleryDisplayItem) {
    // Items without UUID IDs are static fallback items prior to DB migration
    if (!/^[0-9a-f-]{36}$/i.test(item.id)) {
      setIsError(true);
      setMessage(
        "Run the latest Supabase SQL migration (20261206000000_products_and_about_cms.sql) so built-in gallery photos are stored in the database and can be removed.",
      );
      return;
    }

    setDeletingId(item.id);
    setMessage("");
    setIsError(false);
    const supabase = createSupabaseBrowserClient();

    const isStaticAsset =
      item.storage_path.startsWith("/") || item.storage_path.startsWith("http");

    // Delete storage file first only when stored in the Supabase gallery bucket
    if (!isStaticAsset) {
      const { error: storageError } = await supabase.storage
        .from("gallery")
        .remove([item.storage_path]);

      if (storageError) {
        setDeletingId(null);
        setIsError(true);
        setMessage(`Could not delete the media file: ${storageError.message}`);
        return;
      }
    }

    const { error: recordError } = await supabase
      .from("gallery_items")
      .delete()
      .eq("id", item.id);

    setDeletingId(null);
    if (recordError) {
      setIsError(true);
      setMessage(`Could not remove the gallery item: ${recordError.message}`);
    } else {
      setMessage("Gallery item removed.");
    }
    router.refresh();
  }

  async function handleUpload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setIsError(false);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const file = formData.get("media");
    const altText = String(formData.get("alt_text") ?? "").trim();
    const caption = String(formData.get("caption") ?? "").trim();
    const section = String(formData.get("section") ?? "recent").trim() || "recent";

    if (!(file instanceof File) || file.size === 0) {
      setIsError(true);
      setMessage("Choose an image or video to upload.");
      return;
    }

    const mediaType = mediaTypes[file.type];
    if (!mediaType) {
      setIsError(true);
      setMessage("Use a JPG, PNG, WebP, GIF, MP4 or WebM file.");
      return;
    }
    if (file.size > maxFileSize) {
      setIsError(true);
      setMessage("Files must be 100 MB or smaller.");
      return;
    }
    if (altText.length < 3 || altText.length > 240 || caption.length > 500) {
      setIsError(true);
      setMessage("Add image description of 3–240 characters and a caption under 500 characters.");
      return;
    }

    setIsUploading(true);
    const supabase = createSupabaseBrowserClient();
    const storagePath = `${crypto.randomUUID()}${mediaType.extension}`;
    const { error: uploadError } = await supabase.storage
      .from("gallery")
      .upload(storagePath, file, { cacheControl: "3600", contentType: file.type });

    if (uploadError) {
      setIsUploading(false);
      setIsError(true);
      setMessage(`Could not upload media: ${uploadError.message}`);
      return;
    }

    const insertPayload = {
      storage_path: storagePath,
      media_type: mediaType.kind,
      alt_text: altText,
      caption,
      display_order: 0,
      ...(hasSectionColumn ? { section } : {}),
    };

    const { error: recordError } = await supabase.from("gallery_items").insert(insertPayload);

    if (recordError) {
      const { error: cleanupError } = await supabase.storage.from("gallery").remove([storagePath]);
      setIsUploading(false);
      setIsError(true);
      setMessage(
        cleanupError
          ? `Could not save gallery details: ${recordError.message}. The uploaded file also needs cleanup: ${cleanupError.message}`
          : `Could not save gallery details: ${recordError.message}`,
      );
      return;
    }

    form.reset();
    setIsUploading(false);
    setMessage("Media uploaded and added to the public gallery.");
    router.refresh();
  }

  const visibleItems = items.filter((item) =>
    sectionFilter === "all" ? true : (item.section || "recent") === sectionFilter,
  );

  return (
    <div className="cms-gallery">
      <section className="cms-card">
        <div className="cms-section-heading">
          <div>
            <p className="cms-eyebrow">Public gallery</p>
            <h2>Upload new photos and videos</h2>
          </div>
          <p>Supported: JPG, PNG, WebP, GIF, MP4 and WebM. Maximum file size: 100 MB.</p>
        </div>
        <form className="cms-record-form" onSubmit={handleUpload}>
          <label className="cms-field-wide">
            <span className="cms-label-text">
              Image or video
            </span>
            <input accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm" name="media" required type="file" />
          </label>
          <label>
            <span className="cms-label-text">
              Accessible description
            </span>
            <input maxLength={240} name="alt_text" placeholder="e.g. Freshly harvested catfish at Favosa Farms" required />
          </label>
          <label>
            Caption
            <input maxLength={500} name="caption" placeholder="Optional caption displayed under the image" />
          </label>
          {hasSectionColumn && (
            <label>
              Gallery section
              <select defaultValue="recent" name="section">
                {Object.entries(gallerySectionLabels).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          )}
          <div className="cms-form-footer cms-field-wide">
            {message ? (
              <p aria-live={isError ? "assertive" : "polite"} className={`cms-action-message${isError ? " is-error" : " is-success"}`} role={isError ? "alert" : "status"}>
                {message}
              </p>
            ) : null}
            <button className="cms-primary-button" disabled={isUploading} type="submit">
              {isUploading ? "Uploading…" : "Upload to gallery"}
            </button>
          </div>
        </form>
      </section>

      <section className="cms-card">
        <div className="cms-section-heading">
          <div>
            <p className="cms-eyebrow">Published media</p>
            <h2>Existing &amp; uploaded gallery items</h2>
          </div>
          <p>{visibleItems.length} {visibleItems.length === 1 ? "item" : "items"} shown.</p>
        </div>

        <div className="cms-filter-pills" style={{ marginBottom: 16 }}>
          <button
            type="button"
            className={`cms-filter-pill${sectionFilter === "all" ? " is-active" : ""}`}
            onClick={() => setSectionFilter("all")}
          >
            All ({items.length})
          </button>
          {Object.entries(gallerySectionLabels).map(([key, label]) => {
            const count = items.filter((i) => (i.section || "recent") === key).length;
            if (count === 0) return null;
            return (
              <button
                key={key}
                type="button"
                className={`cms-filter-pill${sectionFilter === key ? " is-active" : ""}`}
                onClick={() => setSectionFilter(key)}
              >
                {label} ({count})
              </button>
            );
          })}
        </div>

        {visibleItems.length ? (
          <div className="cms-gallery-grid">
            {visibleItems.map((item) => (
              <article className="cms-gallery-item" key={item.id}>
                <MediaPreview item={item} />
                <div>
                  <p>{item.caption || item.alt_text}</p>
                  <div className="cms-gallery-item-meta">
                    <span>
                      {item.media_type} · {gallerySectionLabels[item.section] || item.section || "Recent"}
                    </span>
                    <div className="cms-gallery-item-actions">
                      <div aria-label="Change image order" className="cms-gallery-order-controls" role="group">
                        <button
                          aria-label={`Move ${item.caption || item.alt_text} earlier`}
                          className="cms-secondary-button"
                          disabled={
                            orderingId !== null ||
                            !hasSectionColumn ||
                            !/^[0-9a-f-]{36}$/i.test(item.id) ||
                            items.filter((candidate) => (candidate.section || "recent") === (item.section || "recent"))[0]?.id === item.id
                          }
                          onClick={() => handleMove(item, -1)}
                          type="button"
                        >
                          ↑
                        </button>
                        <button
                          aria-label={`Move ${item.caption || item.alt_text} later`}
                          className="cms-secondary-button"
                          disabled={
                            orderingId !== null ||
                            !hasSectionColumn ||
                            !/^[0-9a-f-]{36}$/i.test(item.id) ||
                            items.filter((candidate) => (candidate.section || "recent") === (item.section || "recent")).slice(-1)[0]?.id === item.id
                          }
                          onClick={() => handleMove(item, 1)}
                          type="button"
                        >
                          ↓
                        </button>
                      </div>
                      <button
                        className="cms-secondary-button"
                        disabled={savingId === item.id || deletingId === item.id || orderingId === item.id}
                        onClick={() => startEditing(item)}
                        type="button"
                      >
                        Edit details
                      </button>
                      <button
                        className="cms-danger-button"
                        disabled={deletingId === item.id || savingId === item.id || orderingId === item.id}
                        onClick={() => handleDelete(item)}
                        type="button"
                      >
                        {deletingId === item.id ? "Removing…" : "Remove"}
                      </button>
                    </div>
                  </div>
                  {editingId !== item.id &&
                    editMessageItemId === item.id &&
                    editMessage && (
                      <p
                        aria-live={isEditError ? "assertive" : "polite"}
                        className={`cms-action-message${isEditError ? " is-error" : " is-success"}`}
                        role={isEditError ? "alert" : "status"}
                      >
                        {editMessage}
                      </p>
                    )}
                  {editingId === item.id && (
                    <form
                      className="cms-gallery-edit-form"
                      onSubmit={(event) => handleEdit(event, item)}
                    >
                      <label>
                        Accessible description
                        <input
                          maxLength={240}
                          onChange={(event) =>
                            setEditDraft((draft) => ({ ...draft, altText: event.target.value }))
                          }
                          required
                          value={editDraft.altText}
                        />
                      </label>
                      <label>
                        Caption
                        <input
                          maxLength={500}
                          onChange={(event) =>
                            setEditDraft((draft) => ({ ...draft, caption: event.target.value }))
                          }
                          value={editDraft.caption}
                        />
                      </label>
                      {hasSectionColumn && (
                        <label>
                          Gallery section
                          <select
                            onChange={(event) =>
                              setEditDraft((draft) => ({ ...draft, section: event.target.value }))
                            }
                            value={editDraft.section}
                          >
                            {Object.entries(gallerySectionLabels).map(([key, label]) => (
                              <option key={key} value={key}>
                                {label}
                              </option>
                            ))}
                          </select>
                        </label>
                      )}
                      {editMessage && (
                        <p
                          aria-live={isEditError ? "assertive" : "polite"}
                          className={`cms-action-message${isEditError ? " is-error" : " is-success"}`}
                          role={isEditError ? "alert" : "status"}
                        >
                          {editMessage}
                        </p>
                      )}
                      <div className="cms-gallery-edit-actions">
                        <button
                          className="cms-secondary-button"
                          disabled={savingId === item.id}
                          onClick={() => setEditingId(null)}
                          type="button"
                        >
                          Cancel
                        </button>
                        <button className="cms-primary-button" disabled={savingId === item.id} type="submit">
                          {savingId === item.id ? "Saving…" : "Save changes"}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="cms-empty">No gallery items in this section yet. Upload your first image or video above.</p>
        )}
      </section>
    </div>
  );
}
