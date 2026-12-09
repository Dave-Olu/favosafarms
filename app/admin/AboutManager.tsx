"use client";

import { useActionState, useState } from "react";
import type { AboutContent, AboutMetric } from "../../lib/cms";
import { saveAboutContent, type CmsActionState } from "./actions";
import { ImageListEditor, SingleImageField } from "./ImageField";

type ViewMode = "split" | "edit" | "preview";
type AboutSubSection =
  | "hero"
  | "intro"
  | "story"
  | "mission"
  | "commitment"
  | "promise"
  | "vision"
  | "farm";

const initialState: CmsActionState = { message: "", success: true };

export default function AboutManager({
  initialContent,
  metrics,
  tableReady,
}: {
  initialContent: AboutContent;
  metrics: AboutMetric[];
  tableReady: boolean;
}) {
  const [viewMode, setViewMode] = useState<ViewMode>("split");
  const [subSection, setSubSection] = useState<AboutSubSection>("hero");
  const [about, setAbout] = useState<AboutContent>(initialContent);
  const [state, action, isPending] = useActionState(saveAboutContent, initialState);

  function updateField<K extends keyof AboutContent>(key: K, value: AboutContent[K]) {
    setAbout((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <section className="cms-section-container">
      <div className="cms-section-controls">
        <div>
          <p className="cms-eyebrow">About Us Page</p>
          <h2>Edit About Page Content &amp; Photos</h2>
          <p className="cms-section-desc">
            Update every story section, mission, vision, founder bio, and add or remove page photos before publishing.
          </p>
        </div>

        <div aria-label="View mode" className="cms-view-toggle" role="group">
          <button
            className={`cms-view-btn${viewMode === "split" ? " is-active" : ""}`}
            onClick={() => setViewMode("split")}
            type="button"
          >
            Split View
          </button>
          <button
            className={`cms-view-btn${viewMode === "edit" ? " is-active" : ""}`}
            onClick={() => setViewMode("edit")}
            type="button"
          >
            Edit
          </button>
          <button
            className={`cms-view-btn${viewMode === "preview" ? " is-active" : ""}`}
            onClick={() => setViewMode("preview")}
            type="button"
          >
            Preview
          </button>
        </div>
      </div>

      {!tableReady && (
        <div className="cms-migration-banner" role="alert">
          <strong>Setup required in Supabase:</strong> Run all migrations in timestamp order,
          including{" "}
          <code>supabase/migrations/20261209010000_about_copy_sections.sql</code>, to save the About page sections.
        </div>
      )}

      {/* Sub-section pills */}
      <div aria-label="About page sections" className="cms-filter-pills">
        {[
          { id: "hero", label: "1. Hero Banner" },
          { id: "intro", label: "2. About Intro" },
          { id: "story", label: "3. Our Story & Photos" },
          { id: "mission", label: "4. Mission & Values" },
          { id: "commitment", label: "5. Healthy Living Commitment" },
          { id: "promise", label: "6. The Favosa Promise" },
          { id: "vision", label: "7. Vision & Founder" },
          { id: "farm", label: "8. Impact & Our Farm Photos" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`cms-filter-pill${subSection === tab.id ? " is-active" : ""}`}
            onClick={() => setSubSection(tab.id as AboutSubSection)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className={`cms-workspace-grid cms-workspace--${viewMode}`}>
        {(viewMode === "split" || viewMode === "edit") && (
          <div className="cms-editor-pane">
            <div className="cms-pane-badge">Editing About Us Page</div>

            <form action={action} className="cms-form-stack">
              {/* Hidden serialized inputs covering ALL sections regardless of active sub-tab */}
              <input name="hero_image" type="hidden" value={about.hero_image} />
              <input name="hero_title" type="hidden" value={about.hero_title} />
              <input name="hero_subtitle" type="hidden" value={about.hero_subtitle} />
              <input name="hero_description" type="hidden" value={about.hero_description} />
              <input name="hero_cta_label" type="hidden" value={about.hero_cta_label} />
              <input
                name="intro_paragraphs_json"
                type="hidden"
                value={JSON.stringify(about.intro_paragraphs)}
              />

              <input name="story_label" type="hidden" value={about.story_label} />
              <input name="story_title" type="hidden" value={about.story_title} />
              <input
                name="story_paragraphs_json"
                type="hidden"
                value={JSON.stringify(about.story_paragraphs)}
              />
              <input
                name="story_images_json"
                type="hidden"
                value={JSON.stringify(about.story_images)}
              />

              <input name="mission_label" type="hidden" value={about.mission_label} />
              <input name="mission_title" type="hidden" value={about.mission_title} />
              <input
                name="mission_points_json"
                type="hidden"
                value={JSON.stringify(about.mission_points)}
              />
              <input name="values_label" type="hidden" value={about.values_label} />
              <input
                name="values_items_json"
                type="hidden"
                value={JSON.stringify(about.values_items)}
              />
              <input name="commitment_title" type="hidden" value={about.commitment_title} />
              <input name="commitment_subtitle" type="hidden" value={about.commitment_subtitle} />
              <input
                name="commitment_intro_paragraphs_json"
                type="hidden"
                value={JSON.stringify(about.commitment_intro_paragraphs)}
              />
              <input
                name="commitment_items_json"
                type="hidden"
                value={JSON.stringify(about.commitment_items)}
              />
              <input
                name="commitment_closing_paragraphs_json"
                type="hidden"
                value={JSON.stringify(about.commitment_closing_paragraphs)}
              />
              <input name="promise_title" type="hidden" value={about.promise_title} />
              <input name="promise_intro" type="hidden" value={about.promise_intro} />
              <input
                name="promise_points_json"
                type="hidden"
                value={JSON.stringify(about.promise_points)}
              />

              <input name="vision_label" type="hidden" value={about.vision_label} />
              <input name="vision_title" type="hidden" value={about.vision_title} />
              <input name="vision_image" type="hidden" value={about.vision_image} />
              <input name="vision_image_alt" type="hidden" value={about.vision_image_alt} />
              <input name="founder_label" type="hidden" value={about.founder_label} />
              <input name="founder_name" type="hidden" value={about.founder_name} />
              <input
                name="founder_paragraphs_json"
                type="hidden"
                value={JSON.stringify(about.founder_paragraphs)}
              />
              <input name="founder_image" type="hidden" value={about.founder_image} />
              <input name="founder_image_alt" type="hidden" value={about.founder_image_alt} />

              <input name="impact_label" type="hidden" value={about.impact_label} />
              <input name="farm_title" type="hidden" value={about.farm_title} />
              <input name="farm_cta_label" type="hidden" value={about.farm_cta_label} />
              <input name="farm_cta_href" type="hidden" value={about.farm_cta_href} />
              <input
                name="farm_photos_json"
                type="hidden"
                value={JSON.stringify(about.farm_photos)}
              />

              {/* ── 1. HERO ── */}
              {subSection === "hero" && (
                <div className="cms-form-stack">
                  <div className="cms-form-grid">
                    <label>
                      Hero Main Title
                      <input
                        maxLength={180}
                        onChange={(e) => updateField("hero_title", e.target.value)}
                        required
                        value={about.hero_title}
                      />
                    </label>
                    <label>
                      Hero Button Label
                      <input
                        maxLength={80}
                        onChange={(e) => updateField("hero_cta_label", e.target.value)}
                        value={about.hero_cta_label}
                      />
                    </label>
                    <label className="cms-field-wide">
                      Hero Subtitle (use new lines for line breaks)
                      <textarea
                        maxLength={300}
                        onChange={(e) => updateField("hero_subtitle", e.target.value)}
                        rows={2}
                        value={about.hero_subtitle}
                      />
                    </label>
                    <label className="cms-field-wide">
                      Hero Description
                      <textarea
                        maxLength={1000}
                        onChange={(e) => updateField("hero_description", e.target.value)}
                        rows={3}
                        value={about.hero_description}
                      />
                    </label>
                  </div>

                  <SingleImageField
                    folder="about"
                    helpText="Background banner image at the top of the About page"
                    label="About Hero Background Image"
                    onChange={(url) => updateField("hero_image", url)}
                    value={about.hero_image}
                  />
                </div>
              )}

              {subSection === "intro" && (
                <div className="cms-form-grid">
                  <label className="cms-field-wide">
                    About introduction paragraphs (separate paragraphs with a blank line)
                    <textarea
                      onChange={(event) =>
                        updateField("intro_paragraphs", event.target.value.split(/\n\s*\n/))
                      }
                      rows={10}
                      value={about.intro_paragraphs.join("\n\n")}
                    />
                  </label>
                </div>
              )}

              {/* ── 2. OUR STORY ── */}
              {subSection === "story" && (
                <div className="cms-form-stack">
                  <div className="cms-form-grid">
                    <label>
                      Section Eyebrow Label
                      <input
                        maxLength={80}
                        onChange={(e) => updateField("story_label", e.target.value)}
                        value={about.story_label}
                      />
                    </label>
                    <label>
                      Story Heading
                      <input
                        maxLength={200}
                        onChange={(e) => updateField("story_title", e.target.value)}
                        required
                        value={about.story_title}
                      />
                    </label>
                    <label className="cms-field-wide">
                      Story Paragraphs (separate paragraphs with a blank line)
                      <textarea
                        onChange={(e) =>
                          updateField(
                            "story_paragraphs",
                            e.target.value.split(/\n\s*\n/),
                          )
                        }
                        rows={7}
                        value={about.story_paragraphs.join("\n\n")}
                      />
                    </label>
                  </div>

                  <ImageListEditor
                    folder="about"
                    items={about.story_images}
                    maxItems={6}
                    onChange={(next) => updateField("story_images", next)}
                    title="Our Story Photos (Remove existing or add new)"
                  />
                </div>
              )}

              {/* ── 3. MISSION & VALUES ── */}
              {subSection === "mission" && (
                <div className="cms-form-stack">
                  <div className="cms-form-grid">
                    <label>
                      Mission Label
                      <input
                        maxLength={80}
                        onChange={(e) => updateField("mission_label", e.target.value)}
                        value={about.mission_label}
                      />
                    </label>
                    <label>
                      Values Label
                      <input
                        maxLength={80}
                        onChange={(e) => updateField("values_label", e.target.value)}
                        value={about.values_label}
                      />
                    </label>
                    <label className="cms-field-wide">
                      Mission Statement
                      <textarea
                        maxLength={300}
                        onChange={(e) => updateField("mission_title", e.target.value)}
                        required
                        rows={2}
                        value={about.mission_title}
                      />
                    </label>
                    <label className="cms-field-wide">
                      Mission Bullet Points (one per line)
                      <textarea
                        onChange={(e) =>
                          updateField("mission_points", e.target.value.split("\n"))
                        }
                        rows={5}
                        value={about.mission_points.join("\n")}
                      />
                    </label>
                  </div>

                  <div className="cms-sublist-box">
                    <div className="cms-sublist-head">
                      <strong>Core Values ({about.values_items.length})</strong>
                      <button
                        className="cms-small-btn"
                        onClick={() =>
                          updateField("values_items", [
                            ...about.values_items,
                            { icon: "shield", title: "New Value", description: "Description" },
                          ])
                        }
                        type="button"
                      >
                        + Add Value
                      </button>
                    </div>
                    {about.values_items.map((item, idx) => (
                      <div className="cms-sublist-row cms-sublist-row--4col" key={idx}>
                        <select
                          aria-label="Value icon"
                          onChange={(e) =>
                            updateField(
                              "values_items",
                              about.values_items.map((v, i) =>
                                i === idx ? { ...v, icon: e.target.value } : v,
                              ),
                            )
                          }
                          value={item.icon}
                        >
                          <option value="shield">Shield (Integrity)</option>
                          <option value="rosette">Rosette (Quality)</option>
                          <option value="graduation">Cap (Education)</option>
                          <option value="leaf">Leaf (Sustainability)</option>
                        </select>
                        <input
                          aria-label="Value title"
                          onChange={(e) =>
                            updateField(
                              "values_items",
                              about.values_items.map((v, i) =>
                                i === idx ? { ...v, title: e.target.value } : v,
                              ),
                            )
                          }
                          placeholder="Title"
                          value={item.title}
                        />
                        <input
                          aria-label="Value description"
                          onChange={(e) =>
                            updateField(
                              "values_items",
                              about.values_items.map((v, i) =>
                                i === idx ? { ...v, description: e.target.value } : v,
                              ),
                            )
                          }
                          placeholder="Short description"
                          value={item.description}
                        />
                        <button
                          className="cms-danger-icon-btn"
                          onClick={() =>
                            updateField(
                              "values_items",
                              about.values_items.filter((_, i) => i !== idx),
                            )
                          }
                          title="Remove value"
                          type="button"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {subSection === "commitment" && (
                <div className="cms-form-stack">
                  <div className="cms-form-grid">
                    <label>
                      Section Title
                      <input
                        maxLength={160}
                        onChange={(event) => updateField("commitment_title", event.target.value)}
                        value={about.commitment_title}
                      />
                    </label>
                    <label>
                      Section Subtitle
                      <input
                        maxLength={240}
                        onChange={(event) => updateField("commitment_subtitle", event.target.value)}
                        value={about.commitment_subtitle}
                      />
                    </label>
                    <label className="cms-field-wide">
                      Introduction paragraphs (separate with a blank line)
                      <textarea
                        onChange={(event) =>
                          updateField(
                            "commitment_intro_paragraphs",
                            event.target.value.split(/\n\s*\n/),
                          )
                        }
                        rows={5}
                        value={about.commitment_intro_paragraphs.join("\n\n")}
                      />
                    </label>
                  </div>
                  <div className="cms-sublist-box">
                    <div className="cms-sublist-head">
                      <strong>Commitments ({about.commitment_items.length})</strong>
                      <button
                        className="cms-small-btn"
                        onClick={() =>
                          updateField("commitment_items", [
                            ...about.commitment_items,
                            { icon: "leaf", title: "", description: "" },
                          ])
                        }
                        type="button"
                      >
                        + Add Commitment
                      </button>
                    </div>
                    {about.commitment_items.map((item, index) => (
                      <div className="cms-sublist-row" key={index}>
                        <input
                          aria-label="Commitment title"
                          maxLength={120}
                          onChange={(event) =>
                            updateField(
                              "commitment_items",
                              about.commitment_items.map((current, itemIndex) =>
                                itemIndex === index
                                  ? { ...current, title: event.target.value }
                                  : current,
                              ),
                            )
                          }
                          placeholder="Commitment title"
                          value={item.title}
                        />
                        <textarea
                          aria-label="Commitment description"
                          maxLength={1200}
                          onChange={(event) =>
                            updateField(
                              "commitment_items",
                              about.commitment_items.map((current, itemIndex) =>
                                itemIndex === index
                                  ? { ...current, description: event.target.value }
                                  : current,
                              ),
                            )
                          }
                          placeholder="Commitment description"
                          rows={3}
                          value={item.description}
                        />
                        <button
                          className="cms-danger-icon-btn"
                          onClick={() =>
                            updateField(
                              "commitment_items",
                              about.commitment_items.filter((_, itemIndex) => itemIndex !== index),
                            )
                          }
                          title="Remove commitment"
                          type="button"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                  <label>
                    Closing paragraphs (separate with a blank line)
                    <textarea
                      onChange={(event) =>
                        updateField(
                          "commitment_closing_paragraphs",
                          event.target.value.split(/\n\s*\n/),
                        )
                      }
                      rows={5}
                      value={about.commitment_closing_paragraphs.join("\n\n")}
                    />
                  </label>
                </div>
              )}

              {subSection === "promise" && (
                <div className="cms-form-grid">
                  <label>
                    Promise Heading
                    <input
                      maxLength={160}
                      onChange={(event) => updateField("promise_title", event.target.value)}
                      value={about.promise_title}
                    />
                  </label>
                  <label className="cms-field-wide">
                    Promise Introduction
                    <textarea
                      maxLength={1000}
                      onChange={(event) => updateField("promise_intro", event.target.value)}
                      rows={3}
                      value={about.promise_intro}
                    />
                  </label>
                  <label className="cms-field-wide">
                    Promise principles (one per line)
                    <textarea
                      onChange={(event) =>
                        updateField("promise_points", event.target.value.split("\n"))
                      }
                      rows={5}
                      value={about.promise_points.join("\n")}
                    />
                  </label>
                </div>
              )}

              {/* ── 4. VISION & FOUNDER ── */}
              {subSection === "vision" && (
                <div className="cms-form-stack">
                  <div className="cms-form-grid">
                    <label>
                      Vision Label
                      <input
                        maxLength={80}
                        onChange={(e) => updateField("vision_label", e.target.value)}
                        value={about.vision_label}
                      />
                    </label>
                    <label>
                      Vision Statement
                      <textarea
                        maxLength={300}
                        onChange={(e) => updateField("vision_title", e.target.value)}
                        required
                        rows={2}
                        value={about.vision_title}
                      />
                    </label>
                  </div>

                  <div className="cms-form-grid">
                    <label>
                      Founder Section Label
                      <input
                        maxLength={80}
                        onChange={(e) => updateField("founder_label", e.target.value)}
                        value={about.founder_label}
                      />
                    </label>
                    <label>
                      Founder Name
                      <input
                        maxLength={140}
                        onChange={(e) => updateField("founder_name", e.target.value)}
                        required
                        value={about.founder_name}
                      />
                    </label>
                    <label className="cms-field-wide">
                      Founder Bio Paragraphs (separate with blank line)
                      <textarea
                        onChange={(e) =>
                          updateField(
                            "founder_paragraphs",
                            e.target.value.split(/\n\s*\n/),
                          )
                        }
                        rows={6}
                        value={about.founder_paragraphs.join("\n\n")}
                      />
                    </label>
                    <label className="cms-field-wide">
                      Founder Portrait Alt Text
                      <input
                        maxLength={240}
                        onChange={(e) => updateField("founder_image_alt", e.target.value)}
                        value={about.founder_image_alt}
                      />
                    </label>
                  </div>

                  <SingleImageField
                    folder="about"
                    label="Founder Portrait Image"
                    onChange={(url) => updateField("founder_image", url)}
                    value={about.founder_image}
                  />
                </div>
              )}

              {/* ── 5. IMPACT & OUR FARM GALLERY ── */}
              {subSection === "farm" && (
                <div className="cms-form-stack">
                  <div className="cms-form-grid">
                    <label>
                      Impact Banner Title
                      <input
                        maxLength={120}
                        onChange={(e) => updateField("impact_label", e.target.value)}
                        value={about.impact_label}
                      />
                    </label>
                    <label>
                      Bottom Farm Gallery Title
                      <input
                        maxLength={120}
                        onChange={(e) => updateField("farm_title", e.target.value)}
                        value={about.farm_title}
                      />
                    </label>
                    <label>
                      Gallery Button Text
                      <input
                        maxLength={120}
                        onChange={(e) => updateField("farm_cta_label", e.target.value)}
                        value={about.farm_cta_label}
                      />
                    </label>
                    <label>
                      Gallery Button Destination Link
                      <input
                        maxLength={240}
                        onChange={(e) => updateField("farm_cta_href", e.target.value)}
                        placeholder="/gallery"
                        value={about.farm_cta_href}
                      />
                    </label>
                  </div>

                  <ImageListEditor
                    folder="about"
                    items={about.farm_photos}
                    maxItems={10}
                    onChange={(next) => updateField("farm_photos", next)}
                    title="Our Farm Gallery Strip (Bottom of About Page)"
                  />
                </div>
              )}

              <div className="cms-form-footer">
                <div>
                  {state.message && (
                    <p
                      className={`cms-action-message${state.success ? " is-success" : " is-error"}`}
                      role={state.success ? "status" : "alert"}
                    >
                      {state.message}
                    </p>
                  )}
                </div>
                <button
                  className="cms-primary-button"
                  disabled={isPending || !tableReady}
                  type="submit"
                >
                  {isPending ? "Saving About Page…" : "Save All About Page Changes"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Live About Us Preview */}
        {(viewMode === "split" || viewMode === "preview") && (
          <div className="cms-preview-pane">
            <div className="cms-preview-header">
              <span className="cms-preview-badge">Public About Page Preview (Live)</span>
              <span className="cms-preview-hint">Updates immediately as you edit</span>
            </div>

            <div className="cms-preview-canvas cms-about-preview">
              {/* Hero */}
              <div
                className="cms-ap-hero"
                style={
                  about.hero_image
                    ? { backgroundImage: `linear-gradient(rgba(11,61,40,0.68), rgba(11,61,40,0.68)), url("${about.hero_image}")` }
                    : undefined
                }
              >
                <h3>{about.hero_title}</h3>
                <p className="cms-ap-hero-sub">{about.hero_subtitle}</p>
                <p className="cms-ap-hero-desc">{about.hero_description}</p>
                <span className="cms-ap-hero-btn">{about.hero_cta_label} ↓</span>
              </div>

              {about.intro_paragraphs.length > 0 && (
                <div className="cms-ap-block">
                  {about.intro_paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              )}

              {/* Story */}
              <div className="cms-ap-block">
                <span className="cms-ap-kicker">◆ {about.story_label}</span>
                <h4>{about.story_title}</h4>
                {about.story_paragraphs.filter(Boolean).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {about.story_images.length > 0 && (
                  <div className="cms-ap-photo-strip">
                    {about.story_images.map((img, i) => (
                      <img alt={img.alt} key={`${img.src}-${i}`} src={img.src} />
                    ))}
                  </div>
                )}
              </div>

              {/* Mission, Values & Vision */}
              <div className="cms-ap-mv-grid">
                <div className="cms-ap-block cms-ap-mv-mission">
                  <span className="cms-ap-kicker">◆ {about.mission_label}</span>
                  <h4>{about.mission_title}</h4>
                  <ul className="cms-ap-bullets">
                    {about.mission_points.filter(Boolean).map((pt, i) => (
                      <li key={i}>✓ {pt}</li>
                    ))}
                  </ul>
                </div>
                <div className="cms-ap-block cms-ap-mv-values">
                  <span className="cms-ap-kicker">◆ {about.values_label}</span>
                  <div className="cms-ap-values-grid">
                    {about.values_items.map((v, i) => (
                      <div className="cms-ap-val-card" key={i}>
                        <strong>{v.title}</strong>
                        <span>{v.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="cms-ap-block cms-ap-mv-vision">
                  <span className="cms-ap-kicker">◆ {about.vision_label}</span>
                  <h4>{about.vision_title}</h4>
                </div>
              </div>

              <div className="cms-ap-block">
                <span className="cms-ap-kicker">◆ {about.commitment_title}</span>
                <h4>{about.commitment_subtitle}</h4>
                {about.commitment_intro_paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                <div className="cms-ap-values-grid">
                  {about.commitment_items.map((item, index) => (
                    <div className="cms-ap-val-card" key={`${item.title}-${index}`}>
                      <strong>{item.title}</strong>
                      <span>{item.description}</span>
                    </div>
                  ))}
                </div>
                {about.commitment_closing_paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="cms-ap-block">
                <h4>{about.promise_title}</h4>
                <p>{about.promise_intro}</p>
                <ul className="cms-ap-bullets">
                  {about.promise_points.map((point, index) => (
                    <li key={`${point}-${index}`}>✓ {point}</li>
                  ))}
                </ul>
              </div>

              {/* Founder */}
              <div className="cms-ap-block cms-ap-founder">
                <div>
                  <span className="cms-ap-kicker">◆ {about.founder_label}</span>
                  <h4>{about.founder_name}</h4>
                </div>
                <div className="cms-ap-founder-content">
                  <div>
                    {about.founder_paragraphs.filter(Boolean).map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  {about.founder_image && (
                    <img alt={about.founder_image_alt} className="cms-ap-founder-img" src={about.founder_image} />
                  )}
                </div>
              </div>

              {/* Impact */}
              <div className="cms-preview-impact-box">
                <p className="cms-preview-impact-kicker">✦ {about.impact_label} ✦</p>
                <div className="cms-preview-impact-grid">
                  {metrics.map((m) => (
                    <div className="cms-p-impact-item" key={m.id}>
                      <div className="cms-p-impact-val">{m.value}</div>
                      <div className="cms-p-impact-lbl">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Our Farm Bottom Gallery */}
              {about.farm_photos.length > 0 && (
                <div className="cms-ap-block">
                  <h4>{about.farm_title}</h4>
                  <div className="cms-ap-photo-strip">
                    {about.farm_photos.map((img, i) => (
                      <img alt={img.alt} key={`${img.src}-${i}`} src={img.src} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
