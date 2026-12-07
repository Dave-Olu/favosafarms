"use client";

import { useActionState, useState } from "react";
import type { KnowledgeArticle } from "../../lib/cms";
import {
  createKnowledgeArticle,
  deleteKnowledgeArticle,
  setKnowledgeArticlePublication,
  updateKnowledgeArticle,
  type CmsActionState,
} from "./actions";
import { SingleImageField } from "./ImageField";

const initialState: CmsActionState = { message: "", success: true };

export default function ArticlesManager({
  articles,
  tableReady,
}: {
  articles: KnowledgeArticle[];
  tableReady: boolean;
}) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const selectedArticle = articles.find((article) => article.slug === selectedSlug);

  function startCreate() {
    setSelectedSlug(null);
    setIsCreating(true);
  }

  function startEdit(slug: string) {
    setIsCreating(false);
    setSelectedSlug(slug);
  }

  return (
    <section className="cms-section-container">
      <div className="cms-section-controls">
        <div>
          <p className="cms-eyebrow">Knowledge Hub</p>
          <h2>Manage blog articles</h2>
          <p className="cms-section-desc">
            Edit article text and images, then publish or unpublish each post.
          </p>
        </div>
        <button className="cms-primary-button" disabled={!tableReady} onClick={startCreate} type="button">
          Add article
        </button>
      </div>

      {!tableReady && (
        <div className="cms-migration-banner" role="alert">
          <strong>Setup required in Supabase:</strong> Run{" "}
          <code>supabase/migrations/20261207140000_admin_content_workflows.sql</code> to enable article editing and publishing.
        </div>
      )}

      <div className="cms-articles-layout">
        <div className="cms-articles-list">
          {articles.map((article) => (
            <ArticleCard
              article={article}
              key={article.slug}
              isSelected={selectedSlug === article.slug}
              onEdit={() => startEdit(article.slug)}
              tableReady={tableReady}
            />
          ))}
          {articles.length === 0 && (
            <p className="cms-articles-empty">No articles yet. Add one to get started.</p>
          )}
        </div>

        {isCreating ? (
          <ArticleEditor article={null} key="new-article" onCancel={() => setIsCreating(false)} />
        ) : selectedArticle ? (
          <ArticleEditor
            article={selectedArticle}
            key={selectedArticle.slug}
            onCancel={() => setSelectedSlug(null)}
          />
        ) : (
          <div className="cms-editor-pane cms-articles-prompt">
            <p>Select an article to edit, or add a new article.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function ArticleCard({
  article,
  isSelected,
  onEdit,
  tableReady,
}: {
  article: KnowledgeArticle;
  isSelected: boolean;
  onEdit: () => void;
  tableReady: boolean;
}) {
  const [publishState, publishAction, isPublishing] = useActionState(
    setKnowledgeArticlePublication,
    initialState,
  );
  const [deleteState, deleteAction, isDeleting] = useActionState(
    deleteKnowledgeArticle,
    initialState,
  );
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <article className={`cms-article-admin-card${isSelected ? " is-selected" : ""}`}>
      <div className="cms-article-admin-heading">
        <div>
          <span className={`cms-article-status${article.is_published ? " is-published" : ""}`}>
            {article.is_published ? "Published" : "Draft"}
          </span>
          <h3>{article.title}</h3>
          <p>{article.category} · /knowledge-hub/{article.slug}</p>
        </div>
      </div>
      <div className="cms-article-admin-actions">
        <button className="cms-secondary-button" disabled={!tableReady} onClick={onEdit} type="button">
          Edit
        </button>
        <form action={publishAction}>
          <input name="slug" type="hidden" value={article.slug} />
          <input name="is_published" type="hidden" value={article.is_published ? "false" : "true"} />
          <button className="cms-secondary-button" disabled={!tableReady || isPublishing} type="submit">
            {isPublishing ? "Saving…" : article.is_published ? "Unpublish" : "Publish"}
          </button>
        </form>
        {!confirmDelete ? (
          <button
            className="cms-danger-button"
            disabled={!tableReady}
            onClick={() => setConfirmDelete(true)}
            type="button"
          >
            Delete
          </button>
        ) : (
          <form action={deleteAction}>
            <input name="slug" type="hidden" value={article.slug} />
            <button className="cms-danger-button" disabled={!tableReady || isDeleting} type="submit">
              {isDeleting ? "Deleting…" : "Confirm delete"}
            </button>
          </form>
        )}
      </div>
      {confirmDelete && (
        <button className="cms-link-action" onClick={() => setConfirmDelete(false)} type="button">
          Cancel delete
        </button>
      )}
      {publishState.message && (
        <p
          aria-live={publishState.success ? "polite" : "assertive"}
          className={`cms-action-message${publishState.success ? " is-success" : " is-error"}`}
          role={publishState.success ? "status" : "alert"}
        >
          {publishState.message}
        </p>
      )}
      {deleteState.message && (
        <p
          aria-live={deleteState.success ? "polite" : "assertive"}
          className={`cms-action-message${deleteState.success ? " is-success" : " is-error"}`}
          role={deleteState.success ? "status" : "alert"}
        >
          {deleteState.message}
        </p>
      )}
    </article>
  );
}

function ArticleEditor({
  article,
  onCancel,
}: {
  article: KnowledgeArticle | null;
  onCancel: () => void;
}) {
  const [state, action, isPending] = useActionState(
    article ? updateKnowledgeArticle : createKnowledgeArticle,
    initialState,
  );
  const [image, setImage] = useState(article?.image || "/Images/eggs-optimized.jpg");

  return (
    <div className="cms-editor-pane">
      <div className="cms-pane-badge">{article ? "Edit article" : "New article"}</div>
      <form action={action} className="cms-form-stack">
        {article && <input name="original_slug" type="hidden" value={article.slug} />}
        <input name="image" type="hidden" value={image} />
        <label>
          Article title
          <input defaultValue={article?.title || ""} maxLength={180} name="title" required />
        </label>
        <div className="cms-form-grid">
          <label>
            URL slug
            <input
              defaultValue={article?.slug || ""}
              maxLength={80}
              name="slug"
              placeholder="article-url"
              required
            />
          </label>
          <label>
            Category
            <input
              defaultValue={article?.category || ""}
              maxLength={80}
              name="category"
              placeholder="Poultry"
              required
            />
          </label>
        </div>
        <label>
          Excerpt
          <textarea
            defaultValue={article?.excerpt || ""}
            maxLength={500}
            name="excerpt"
            required
            rows={2}
          />
        </label>
        <label>
          Article body (separate paragraphs with a blank line)
          <textarea
            defaultValue={article?.body || ""}
            maxLength={20000}
            name="body"
            required
            rows={12}
          />
        </label>
        <SingleImageField
          folder="knowledge-hub"
          label="Article image"
          onChange={setImage}
          value={image}
        />
        {state.message && (
          <p
            aria-live={state.success ? "polite" : "assertive"}
            className={`cms-action-message${state.success ? " is-success" : " is-error"}`}
            role={state.success ? "status" : "alert"}
          >
            {state.message}
          </p>
        )}
        <div className="cms-form-footer">
          <button className="cms-secondary-button" onClick={onCancel} type="button">
            Cancel
          </button>
          <button className="cms-primary-button" disabled={isPending} type="submit">
            {isPending ? "Saving…" : article ? "Save changes" : "Save as draft"}
          </button>
        </div>
      </form>
    </div>
  );
}
