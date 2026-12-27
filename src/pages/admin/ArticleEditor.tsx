import { useEffect, useState } from 'react';
import { Loader2, Save, X } from 'lucide-react';
import { supabase } from '../../services/supabase';
import { useMediaUpload } from '../../services/mediaUpload';
import { getCategories, getExperienceAttributes } from '../../services/content';
import { getVerifiedRating } from '../../types';
import type { Article, Badge, Category, ExperienceAttribute, EvaluationField, WorthVerdict } from '../../types';

interface Props {
  article: Article | null;
  onClose: () => void;
}

interface AttrValue {
  attribute_id: string;
  value_text: string;
  value_boolean: boolean | null;
}

const EVALUATION_FIELDS: { key: EvaluationField; label: string; weight: string }[] = [
  { key: 'evaluation_cleanliness', label: 'Cleanliness & Hygiene', weight: '25%' },
  { key: 'evaluation_customer_service', label: 'Customer Service', weight: '20%' },
  { key: 'evaluation_health_options', label: 'Health-Conscious Options', weight: '20%' },
  { key: 'evaluation_ambiance', label: 'Ambiance & Environment', weight: '15%' },
  { key: 'evaluation_bonus', label: 'Bonus Factors', weight: '10%' },
  { key: 'evaluation_safety_accessibility', label: 'Safety & Accessibility', weight: '10%' },
];

const EMPTY: Partial<Article> = {
  slug: '',
  headline: '',
  business_name: '',
  badge: 'none',
  excerpt: '',
  body: '',
  cover_image_url: '',
  cover_image_alt: '',
  city: '',
  state: '',
  visit_date: '',
  is_paid_coverage: false,
  disclosure_text: '',
  status: 'draft',
  is_featured: false,
  author_name: 'Davida Bostic',
  author_image_url: '',
  business_phone: '',
  business_email: '',
  business_website: '',
  business_address: '',
  directions_url: '',
  seo_title: '',
  seo_description: '',
  og_image_url: '',
  worth_verdict: 'none',
  worth_verdict_text: '',
  worth_the_trip_stamp: false,
  evaluation_cleanliness: null,
  evaluation_customer_service: null,
  evaluation_health_options: null,
  evaluation_ambiance: null,
  evaluation_bonus: null,
  evaluation_safety_accessibility: null,
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
}

export default function ArticleEditor({ article, onClose }: Props) {
  const isNew = !article;
  const [form, setForm] = useState<Partial<Article>>(article ?? EMPTY);
  const [categories, setCategories] = useState<Category[]>([]);
  const [attributes, setAttributes] = useState<ExperienceAttribute[]>([]);
  const [attrValues, setAttrValues] = useState<AttrValue[]>([]);
  const [gallery, setGallery] = useState<{ media_id: string; sort_order: number }[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const { upload, uploading, error: uploadError } = useMediaUpload();

  useEffect(() => {
    async function load() {
      const [cats, attrs] = await Promise.all([getCategories(), getExperienceAttributes()]);
      setCategories(cats);
      setAttributes(attrs.filter((a) => a.is_active));
    }
    load();
  }, []);

  useEffect(() => {
    if (!article) return;
    setAttrValues(
      (article.article_experience_attributes ?? []).map((v) => ({
        attribute_id: v.attribute_id,
        value_text: v.value_text ?? '',
        value_boolean: v.value_boolean,
      }))
    );
    setGallery(
      (article.article_media ?? []).map((m) => ({ media_id: m.media_id, sort_order: m.sort_order }))
    );
  }, [article]);

  function update<K extends keyof Article>(key: K, value: Article[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function updateAttr(attributeId: string, patch: Partial<AttrValue>) {
    setAttrValues((vals) => {
      const existing = vals.find((v) => v.attribute_id === attributeId);
      if (existing) {
        return vals.map((v) => (v.attribute_id === attributeId ? { ...v, ...patch } : v));
      }
      return [...vals, { attribute_id: attributeId, value_text: '', value_boolean: null, ...patch } as AttrValue];
    });
  }

  function handleCoverUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    upload([files[0]]).then((results) => {
      if (results[0]) update('cover_image_url', results[0].url);
    });
  }

  function handleGalleryUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    upload(Array.from(files)).then(async (results) => {
      const inserted: { media_id: string; sort_order: number }[] = [];
      for (const r of results) {
        const { data, error: err } = await supabase
          .from('media_assets')
          .insert({ kind: 'image', url: r.url })
          .select('id')
          .single();
        if (!err && data) inserted.push({ media_id: data.id, sort_order: gallery.length + inserted.length });
      }
      setGallery((g) => [...g, ...inserted]);
    });
  }

  async function handleSave(publish: boolean) {
    setError('');
    const headline = form.headline?.trim();
    const businessName = form.business_name?.trim();
    if (!headline || !businessName) {
      setError('Headline and business name are required.');
      return;
    }
    const slug = form.slug?.trim() || slugify(headline);
    if (!/^[a-z0-9-]+$/.test(slug)) {
      setError('The URL slug can only contain letters, numbers, and dashes.');
      return;
    }

    setSaving(true);
    const status = publish ? 'published' : form.status === 'published' ? 'published' : (form.status as string);
    const payload = {
      slug,
      headline,
      business_name: businessName,
      category_id: form.category_id || null,
      badge: (form.badge as Badge) ?? 'none',
      excerpt: form.excerpt || null,
      body: form.body || null,
      cover_image_url: form.cover_image_url || null,
      cover_image_alt: form.cover_image_alt || null,
      city: form.city || null,
      state: form.state || null,
      visit_date: form.visit_date || null,
      is_paid_coverage: form.is_paid_coverage ?? false,
      disclosure_text: form.disclosure_text || null,
      status: publish ? 'published' : status,
      is_featured: form.is_featured ?? false,
      published_at: publish ? (form.published_at ?? new Date().toISOString()) : form.published_at,
      author_name: form.author_name || 'Davida Bostic',
      author_image_url: form.author_image_url || null,
      business_phone: form.business_phone || null,
      business_email: form.business_email || null,
      business_website: form.business_website || null,
      business_address: form.business_address || null,
      directions_url: form.directions_url || null,
      seo_title: form.seo_title || null,
      seo_description: form.seo_description || null,
      og_image_url: form.og_image_url || null,
      worth_verdict: form.worth_verdict ?? 'none',
      worth_verdict_text: form.worth_verdict_text || null,
      worth_the_trip_stamp: form.worth_the_trip_stamp ?? false,
      evaluation_cleanliness: form.evaluation_cleanliness ?? null,
      evaluation_customer_service: form.evaluation_customer_service ?? null,
      evaluation_health_options: form.evaluation_health_options ?? null,
      evaluation_ambiance: form.evaluation_ambiance ?? null,
      evaluation_bonus: form.evaluation_bonus ?? null,
      evaluation_safety_accessibility: form.evaluation_safety_accessibility ?? null,
      updated_at: new Date().toISOString(),
    };

    let articleId = article?.id;
    let saveError: string | null = null;

    if (isNew) {
      const { data, error: err } = await supabase.from('articles').insert(payload).select('id').single();
      if (err) saveError = err.message;
      else articleId = data.id;
    } else {
      const { error: err } = await supabase.from('articles').update(payload).eq('id', article!.id);
      saveError = err?.message ?? null;
    }

    if (saveError) {
      setError(saveError.includes('duplicate') ? 'The URL slug is already in use. Please change it.' : 'Could not save this article. Please try again.');
      setSaving(false);
      return;
    }

    if (!articleId) {
      setError('Saved but could not update details. Please reopen the article.');
      setSaving(false);
      return;
    }

    // Sync experience attributes
    await supabase.from('article_experience_attributes').delete().eq('article_id', articleId);
    const rowsToInsert = attrValues
      .filter((v) => {
        const attr = attributes.find((a) => a.id === v.attribute_id);
        if (!attr) return false;
        return attr.field_type === 'boolean' ? v.value_boolean !== null && v.value_boolean !== undefined : Boolean(v.value_text?.trim());
      })
      .map((v) => {
        const attr = attributes.find((a) => a.id === v.attribute_id)!;
        return {
          article_id: articleId!,
          attribute_id: v.attribute_id,
          value_text: attr.field_type === 'boolean' ? null : v.value_text,
          value_boolean: attr.field_type === 'boolean' ? v.value_boolean : null,
        };
      });
    if (rowsToInsert.length > 0) {
      await supabase.from('article_experience_attributes').insert(rowsToInsert);
    }

    // Sync gallery
    await supabase.from('article_media').delete().eq('article_id', articleId);
    if (gallery.length > 0) {
      await supabase.from('article_media').insert(
        gallery.map((g, i) => ({ article_id: articleId!, media_id: g.media_id, sort_order: i }))
      );
    }

    setSaving(false);
    onClose();
  }

  const activeAttrValues = new Map(attrValues.map((v) => [v.attribute_id, v]));

  if (saving) {
    return (
      <div className="py-24 flex justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-coral-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl font-semibold text-ink-900">
          {isNew ? 'New article' : `Edit: ${article!.headline}`}
        </h1>
        <button onClick={onClose} className="btn-ghost"><X className="h-4 w-4" /> Close</button>
      </div>

      {error && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-sm px-4 py-3">{error}</p>
      )}
      {uploadError && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-sm px-4 py-3">{uploadError}</p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main column */}
        <div className="lg:col-span-2 space-y-6">
          <fieldset className="card-line rounded-sm p-6 space-y-4">
            <legend className="eyebrow">Content</legend>
            <div>
              <label className="input-label" htmlFor="headline">Headline *</label>
              <input id="headline" className="input-field" value={form.headline ?? ''} onChange={(e) => update('headline', e.target.value)} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="input-label" htmlFor="business_name">Business name *</label>
                <input id="business_name" className="input-field" value={form.business_name ?? ''} onChange={(e) => update('business_name', e.target.value)} />
              </div>
              <div>
                <label className="input-label" htmlFor="category">Category</label>
                <select id="category" className="input-field" value={form.category_id ?? ''} onChange={(e) => update('category_id', e.target.value || null)}>
                  <option value="">— None —</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="input-label" htmlFor="excerpt">Excerpt</label>
              <textarea id="excerpt" rows={2} maxLength={400} className="input-field" value={form.excerpt ?? ''}
                onChange={(e) => update('excerpt', e.target.value)} placeholder="One or two sentences shown in previews." />
            </div>
            <div>
              <label className="input-label" htmlFor="body">Article body</label>
              <textarea
                id="body"
                rows={16}
                className="input-field font-mono text-xs"
                value={form.body ?? ''}
                onChange={(e) => update('body', e.target.value)}
                placeholder={'Write the article here. Simple formatting is supported:\n\n<h2>A section heading</h2>\n<p>A paragraph of text.</p>\n<blockquote>A pull quote.</blockquote>'}
              />
              <p className="text-xs text-ink-400 mt-1.5">
                Use simple HTML: &lt;h2&gt; headings, &lt;p&gt; paragraphs, &lt;strong&gt;, &lt;em&gt;, &lt;ul&gt;/&lt;li&gt; lists, and &lt;blockquote&gt;. Scripts and unsafe code are stripped automatically.
              </p>
            </div>
          </fieldset>

          <fieldset className="card-line rounded-sm p-6 space-y-4">
            <legend className="eyebrow">Media</legend>
            <div>
              <label className="input-label">Cover image</label>
              {form.cover_image_url && (
                <img src={form.cover_image_url} alt="" className="w-full aspect-video object-cover rounded-sm mb-3" />
              )}
              <label className="btn-secondary cursor-pointer text-sm">
                {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Upload cover image'}
                <input type="file" accept="image/*" className="sr-only" onChange={(e) => handleCoverUpload(e.target.files)} disabled={uploading} />
              </label>
            </div>
            <div>
              <label className="input-label" htmlFor="cover_alt">Cover image alt text</label>
              <input id="cover_alt" className="input-field" value={form.cover_image_alt ?? ''} onChange={(e) => update('cover_image_alt', e.target.value)} />
            </div>
            <div>
              <label className="input-label">Photo gallery</label>
              <p className="text-xs text-ink-500 mb-2">Images shown in the article gallery. Upload multiple at once.</p>
              {gallery.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-3">
                  {gallery.map((g, i) => (
                    <GalleryThumb key={g.media_id} mediaId={g.media_id} index={i} onRemove={() => setGallery((arr) => arr.filter((x) => x.media_id !== g.media_id))} />
                  ))}
                </div>
              )}
              <label className="btn-secondary cursor-pointer text-sm">
                {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><X className="h-0" />Add gallery photos</>}
                <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => handleGalleryUpload(e.target.files)} disabled={uploading} />
              </label>
            </div>
          </fieldset>

          <fieldset className="card-line rounded-sm p-6 space-y-4">
            <legend className="eyebrow">Business details</legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="input-label" htmlFor="city">City</label>
                <input id="city" className="input-field" value={form.city ?? ''} onChange={(e) => update('city', e.target.value)} />
              </div>
              <div>
                <label className="input-label" htmlFor="state">State</label>
                <input id="state" className="input-field" value={form.state ?? ''} onChange={(e) => update('state', e.target.value)} />
              </div>
              <div>
                <label className="input-label" htmlFor="visit_date">Visit date</label>
                <input id="visit_date" type="date" className="input-field" value={form.visit_date ?? ''} onChange={(e) => update('visit_date', e.target.value)} />
              </div>
              <div>
                <label className="input-label" htmlFor="biz_phone">Business phone</label>
                <input id="biz_phone" className="input-field" value={form.business_phone ?? ''} onChange={(e) => update('business_phone', e.target.value)} />
              </div>
              <div>
                <label className="input-label" htmlFor="biz_email">Business email</label>
                <input id="biz_email" className="input-field" value={form.business_email ?? ''} onChange={(e) => update('business_email', e.target.value)} />
              </div>
              <div>
                <label className="input-label" htmlFor="biz_website">Business website</label>
                <input id="biz_website" type="url" className="input-field" value={form.business_website ?? ''} onChange={(e) => update('business_website', e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="input-label" htmlFor="biz_address">Business address</label>
                <input id="biz_address" className="input-field" value={form.business_address ?? ''} onChange={(e) => update('business_address', e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="input-label" htmlFor="directions">Directions link</label>
                <input id="directions" type="url" className="input-field" value={form.directions_url ?? ''} onChange={(e) => update('directions_url', e.target.value)} />
              </div>
            </div>
          </fieldset>

          <fieldset className="card-line rounded-sm p-6 space-y-4">
            <legend className="eyebrow">SEO</legend>
            <div>
              <label className="input-label" htmlFor="seo_title">Meta title</label>
              <input id="seo_title" maxLength={60} className="input-field" value={form.seo_title ?? ''} onChange={(e) => update('seo_title', e.target.value)} placeholder="Defaults to the headline" />
            </div>
            <div>
              <label className="input-label" htmlFor="seo_desc">Meta description</label>
              <textarea id="seo_desc" rows={2} maxLength={160} className="input-field" value={form.seo_description ?? ''} onChange={(e) => update('seo_description', e.target.value)} placeholder="Defaults to the excerpt" />
            </div>
          </fieldset>
        </div>

        {/* Side column */}
        <div className="space-y-6">
          <fieldset className="card-line rounded-sm p-6 space-y-4">
            <legend className="eyebrow">Publishing</legend>
            <div>
              <label className="input-label" htmlFor="slug">URL slug</label>
              <input id="slug" className="input-field" value={form.slug ?? ''} onChange={(e) => update('slug', e.target.value)}
                placeholder={form.headline ? slugify(form.headline) : 'auto-from-headline'} />
            </div>
            <div>
              <label className="input-label" htmlFor="status">Status</label>
              <select id="status" className="input-field" value={form.status ?? 'draft'} onChange={(e) => update('status', e.target.value as Article['status'])}>
                <option value="draft">Draft</option>
                <option value="scheduled">Scheduled</option>
                <option value="published">Published</option>
              </select>
            </div>
            {form.status === 'scheduled' && (
              <div>
                <label className="input-label" htmlFor="pub_at">Publish at</label>
                <input id="pub_at" type="datetime-local" className="input-field"
                  value={form.published_at ? form.published_at.slice(0, 16) : ''}
                  onChange={(e) => update('published_at', e.target.value ? new Date(e.target.value).toISOString() : null)} />
              </div>
            )}
            <label className="flex items-center gap-2 text-sm text-ink-700">
              <input type="checkbox" className="h-4 w-4 accent-coral-500" checked={form.is_featured ?? false}
                onChange={(e) => update('is_featured', e.target.checked)} />
              Featured homepage article
            </label>
          </fieldset>

          <fieldset className="card-line rounded-sm p-6 space-y-4">
            <legend className="eyebrow">Badge &amp; disclosure</legend>
            <div>
              <label className="input-label" htmlFor="badge">Review badge</label>
              <select id="badge" className="input-field" value={form.badge ?? 'none'} onChange={(e) => update('badge', e.target.value as Badge)}>
                <option value="none">No badge</option>
                <option value="reviewed">Reviewed</option>
                <option value="verified">Verified &amp; Reviewed</option>
              </select>
            </div>
            <label className="flex items-start gap-2 text-sm text-ink-700">
              <input type="checkbox" className="mt-1 h-4 w-4 accent-coral-500" checked={form.is_paid_coverage ?? false}
                onChange={(e) => update('is_paid_coverage', e.target.checked)} />
              Paid / sponsored coverage
            </label>
            {form.is_paid_coverage && (
              <div>
                <label className="input-label" htmlFor="disclosure">Disclosure text</label>
                <textarea id="disclosure" rows={3} className="input-field" value={form.disclosure_text ?? ''}
                  onChange={(e) => update('disclosure_text', e.target.value)}
                  placeholder="Leave blank for the standard disclosure." />
              </div>
            )}
          </fieldset>

          <fieldset className="card-line rounded-sm p-6 space-y-4">
            <legend className="eyebrow">Worth the Trip</legend>
            <p className="text-xs text-ink-500 leading-relaxed">
              Add a verdict only when the firsthand experience supports it. Paid coverage never assigns a verdict automatically.
            </p>
            <div>
              <label className="input-label" htmlFor="worth_verdict">Final verdict</label>
              <select id="worth_verdict" className="input-field" value={form.worth_verdict ?? 'none'} onChange={(e) => update('worth_verdict', e.target.value as WorthVerdict)}>
                <option value="none">Not assigned</option>
                <option value="worth_it">Worth the trip</option>
                <option value="not_worth_it">Not worth the trip</option>
              </select>
            </div>
            <div>
              <label className="input-label" htmlFor="worth_verdict_text">Verdict explanation</label>
              <textarea id="worth_verdict_text" rows={3} className="input-field" value={form.worth_verdict_text ?? ''} onChange={(e) => update('worth_verdict_text', e.target.value)} placeholder="Add the personal reasoning behind the verdict." />
            </div>
            <label className="flex items-start gap-2 text-sm text-ink-700">
              <input type="checkbox" className="mt-1 h-4 w-4 accent-coral-500" checked={form.worth_the_trip_stamp ?? false} onChange={(e) => update('worth_the_trip_stamp', e.target.checked)} />
              Show the Worth the Trip mark when the verdict is positive
            </label>
          </fieldset>

          <fieldset className="card-line rounded-sm p-6 space-y-4">
            <legend className="eyebrow">Weighted Assessment</legend>
            <p className="text-xs text-ink-500 leading-relaxed">
              Complete all six categories to make the 1.00–5.00 overall assessment visible on the article.
            </p>
            {EVALUATION_FIELDS.map((field) => (
              <div key={field.key}>
                <label className="input-label" htmlFor={field.key}>{field.label} <span className="font-normal text-ink-400">({field.weight})</span></label>
                <select id={field.key} className="input-field" value={form[field.key] ?? ''} onChange={(e) => update(field.key, e.target.value ? Number(e.target.value) : null)}>
                  <option value="">Not assessed</option>
                  {[1, 2, 3, 4, 5].map((score) => <option key={score} value={score}>{score}.00</option>)}
                </select>
              </div>
            ))}
            {(() => {
              const scoreFields = EVALUATION_FIELDS.reduce((scores, field) => ({ ...scores, [field.key]: form[field.key] ?? null }), {} as Pick<Article, EvaluationField>);
              const rating = getVerifiedRating(scoreFields);
              return <p className="border-t border-ink-100 pt-4 text-sm font-semibold text-ink-800">{rating === null ? 'Overall assessment appears after all categories are complete.' : `Overall assessment: ${rating.toFixed(2)} / 5.00`}</p>;
            })()}
          </fieldset>

          <fieldset className="card-line rounded-sm p-6 space-y-4">
            <legend className="eyebrow">Experience Report</legend>
            <p className="text-xs text-ink-500 leading-relaxed">
              Only attributes you fill in will appear on the article. Leave others blank.
            </p>
            {attributes.map((attr) => {
              const val = activeAttrValues.get(attr.id);
              return (
                <div key={attr.id} className="border-t border-ink-100 pt-3 first:border-0 first:pt-0">
                  <p className="text-sm font-medium text-ink-800 mb-1.5">{attr.label}</p>
                  {attr.field_type === 'boolean' && (
                    <div className="flex items-center gap-4 text-sm">
                      <label className="flex items-center gap-1.5">
                        <input type="radio" name={`attr-${attr.id}`} checked={val?.value_boolean === true}
                          onChange={() => updateAttr(attr.id, { value_boolean: true })} className="accent-coral-500" />
                        Yes
                      </label>
                      <label className="flex items-center gap-1.5">
                        <input type="radio" name={`attr-${attr.id}`} checked={val?.value_boolean === false}
                          onChange={() => updateAttr(attr.id, { value_boolean: false })} className="accent-coral-500" />
                        No
                      </label>
                      {val?.value_boolean !== null && val?.value_boolean !== undefined && (
                        <button type="button" className="text-xs text-ink-400 hover:text-red-600 underline"
                          onClick={() => setAttrValues((vals) => vals.filter((v) => v.attribute_id !== attr.id))}>
                          Clear
                        </button>
                      )}
                    </div>
                  )}
                  {attr.field_type === 'select' && (
                    <select
                      className="input-field !py-1.5 text-sm"
                      value={val?.value_text ?? ''}
                      onChange={(e) => {
                        if (!e.target.value) setAttrValues((vals) => vals.filter((v) => v.attribute_id !== attr.id));
                        else updateAttr(attr.id, { value_text: e.target.value });
                      }}
                    >
                      <option value="">— Not shown —</option>
                      {(attr.select_options ?? []).map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                  )}
                  {attr.field_type === 'text' && (
                    <input
                      className="input-field !py-1.5 text-sm"
                      value={val?.value_text ?? ''}
                      onChange={(e) => updateAttr(attr.id, { value_text: e.target.value })}
                      placeholder="Describe what was observed…"
                    />
                  )}
                </div>
              );
            })}
          </fieldset>

          <div className="sticky bottom-4 space-y-2">
            <button onClick={() => handleSave(true)} className="btn-primary w-full" disabled={saving || uploading}>
              <Save className="h-4 w-4" /> Save &amp; publish
            </button>
            <button onClick={() => handleSave(false)} className="btn-secondary w-full" disabled={saving || uploading}>
              Save without publishing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function GalleryThumb({ mediaId, index, onRemove }: { mediaId: string; index: number; onRemove: () => void }) {
  const [url, setUrl] = useState('');
  useEffect(() => {
    supabase.from('media_assets').select('url').eq('id', mediaId).maybeSingle().then(({ data }) => {
      if (data) setUrl(data.url);
    });
  }, [mediaId]);
  return (
    <div className="relative group aspect-square rounded-sm overflow-hidden bg-ink-100">
      {url && <img src={url} alt="" className="w-full h-full object-cover" />}
      <button
        type="button"
        onClick={onRemove}
        className="absolute top-1 right-1 p-1 bg-white/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label={`Remove photo ${index + 1}`}
      >
        <X className="h-3 w-3 text-red-600" />
      </button>
      <span className="absolute bottom-1 left-1 text-[10px] text-white bg-black/50 rounded px-1">{index + 1}</span>
    </div>
  );
}
