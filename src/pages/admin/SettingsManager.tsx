import { useEffect, useState } from 'react';
import { Loader2, Plus, Trash2, Save } from 'lucide-react';
import { supabase } from '../../services/supabase';
import { useMediaUpload } from '../../services/mediaUpload';
import { getSiteSettings, getCategories, getExperienceAttributes } from '../../services/content';
import type { SiteSettings, Category, ExperienceAttribute } from '../../types';

export default function SettingsManager() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [attributes, setAttributes] = useState<ExperienceAttribute[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const { upload, uploading, error: uploadError } = useMediaUpload();

  const [newCategory, setNewCategory] = useState('');
  const [newAttr, setNewAttr] = useState({ label: '', icon: 'info', field_type: 'text', select_options: '' });
  const [newFaq, setNewFaq] = useState({ question: '', answer: '' });

  useEffect(() => {
    Promise.all([getSiteSettings(), getCategories(), getExperienceAttributes()])
      .then(([s, c, a]) => {
        setSettings(s);
        setCategories(c);
        setAttributes(a);
      })
      .catch(() => setError('Could not load settings.'));
  }, []);

  if (!settings) {
    return <div className="py-20 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-coral-500" /></div>;
  }

  function patch(part: Partial<SiteSettings>) {
    setSettings((s) => (s ? { ...s, ...part } : s));
    setSaved(false);
  }

  async function handleSave() {
    setSaving(true);
    setError('');
    const { error: err } = await supabase
      .from('site_settings')
      .update({ data: settings, updated_at: new Date().toISOString() })
      .eq('id', 1);
    setSaving(false);
    if (err) {
      setError('Could not save settings. Please try again.');
      return;
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  async function addCategory() {
    const name = newCategory.trim();
    if (!name) return;
    const slug = name.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
    const { error: err } = await supabase.from('categories').insert({ slug, name, sort_order: categories.length + 1 });
    if (err) {
      window.alert('Could not add the category. The name may already exist.');
      return;
    }
    setNewCategory('');
    getCategories().then(setCategories);
  }

  async function removeCategory(id: string) {
    if (!window.confirm('Deactivate this category? Published articles keep their link but it disappears from filters.')) return;
    await supabase.from('categories').update({ is_active: false }).eq('id', id);
    getCategories().then(setCategories);
  }

  async function addAttribute() {
    const label = newAttr.label.trim();
    if (!label) return;
    const key = label.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '_');
    const { error: err } = await supabase.from('experience_attributes').insert({
      key,
      label,
      icon: newAttr.icon,
      field_type: newAttr.field_type,
      select_options: newAttr.field_type === 'select' ? newAttr.select_options.split(',').map((s) => s.trim()).filter(Boolean) : null,
      sort_order: attributes.length + 1,
    });
    if (err) {
      window.alert('Could not add the attribute. A similar one may already exist.');
      return;
    }
    setNewAttr({ label: '', icon: 'info', field_type: 'text', select_options: '' });
    getExperienceAttributes().then(setAttributes);
  }

  async function removeAttribute(id: string) {
    if (!window.confirm('Deactivate this attribute? Existing article values are kept but it will no longer be selectable.')) return;
    await supabase.from('experience_attributes').update({ is_active: false }).eq('id', id);
    getExperienceAttributes().then(setAttributes);
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between sticky top-0 bg-cream py-3 z-10">
        <h1 className="font-serif text-2xl font-semibold text-ink-900">Website Settings</h1>
        <button onClick={handleSave} className="btn-primary !py-2 text-sm" disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Save className="h-4 w-4" /> {saved ? 'Saved' : 'Save settings'}</>}
        </button>
      </div>

      {error && <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-sm px-4 py-3">{error}</p>}
      {uploadError && <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-sm px-4 py-3">{uploadError}</p>}

      {/* Bio & portrait */}
      <fieldset className="card-line rounded-sm p-6 space-y-4">
        <legend className="eyebrow">About Davida</legend>
        <div>
          <label className="input-label">Portrait</label>
          {settings.portrait_url && (
            <img src={settings.portrait_url} alt="Portrait preview" className="w-32 aspect-[4/5] object-cover rounded-sm mb-3" />
          )}
          <label className="btn-secondary cursor-pointer text-sm">
            {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Upload portrait'}
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              disabled={uploading}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) upload([f]).then((r) => r[0] && patch({ portrait_url: r[0].url }));
              }}
            />
          </label>
        </div>
        <div>
          <label className="input-label" htmlFor="bio">Biography <span className="text-ink-400 font-normal">(separate paragraphs with a blank line)</span></label>
          <textarea id="bio" rows={6} className="input-field" value={settings.bio} onChange={(e) => patch({ bio: e.target.value })} />
        </div>
        <div>
          <label className="input-label">Credibility statistics</label>
          <div className="space-y-2 mb-2">
            {settings.stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  className="input-field !py-1.5 text-sm flex-1"
                  placeholder="Value (e.g. 10 million+)"
                  value={stat.value}
                  onChange={(e) => patch({ stats: settings.stats.map((s, j) => (j === i ? { ...s, value: e.target.value } : s)) })}
                />
                <input
                  className="input-field !py-1.5 text-sm flex-[2]"
                  placeholder="Label (e.g. Google review views)"
                  value={stat.label}
                  onChange={(e) => patch({ stats: settings.stats.map((s, j) => (j === i ? { ...s, label: e.target.value } : s)) })}
                />
                <button
                  type="button"
                  onClick={() => patch({ stats: settings.stats.filter((_, j) => j !== i) })}
                  className="p-1.5 text-ink-400 hover:text-red-600"
                  aria-label={`Remove statistic ${i + 1}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="btn-ghost text-coral-600"
            onClick={() => patch({ stats: [...settings.stats, { label: '', value: '' }] })}
          >
            <Plus className="h-4 w-4" /> Add statistic
          </button>
        </div>
        <div>
          <label className="input-label" htmlFor="stats_disclaimer">Statistics disclaimer</label>
          <textarea id="stats_disclaimer" rows={2} className="input-field text-sm" value={settings.stats_disclaimer} onChange={(e) => patch({ stats_disclaimer: e.target.value })} />
        </div>
      </fieldset>

      {/* Social & contact */}
      <fieldset className="card-line rounded-sm p-6 space-y-4">
        <legend className="eyebrow">Social media &amp; contact</legend>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {(['instagram', 'facebook', 'pinterest'] as const).map((key) => (
            <div key={key}>
              <label htmlFor={`social-${key}`} className="input-label capitalize">{key} URL</label>
              <input
                id={`social-${key}`}
                type="url"
                className="input-field"
                placeholder="https://…"
                value={settings.social[key]}
                onChange={(e) => patch({ social: { ...settings.social, [key]: e.target.value } })}
              />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="input-label" htmlFor="contact_email">Contact email</label>
            <input id="contact_email" type="email" className="input-field" value={settings.contact_email} onChange={(e) => patch({ contact_email: e.target.value })} />
          </div>
          <div>
            <label className="input-label" htmlFor="contact_phone">Contact phone</label>
            <input id="contact_phone" className="input-field" value={settings.contact_phone} onChange={(e) => patch({ contact_phone: e.target.value })} />
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm text-ink-700">
          <input
            type="checkbox"
            className="h-4 w-4 accent-coral-500"
            checked={settings.newsletter_enabled}
            onChange={(e) => patch({ newsletter_enabled: e.target.checked })}
          />
          Show newsletter signup publicly
        </label>
      </fieldset>

      {/* Homepage promo */}
      <fieldset className="card-line rounded-sm p-6 space-y-4">
        <legend className="eyebrow">Homepage promotional section</legend>
        <div>
          <label className="input-label" htmlFor="promo_headline">Headline</label>
          <input id="promo_headline" className="input-field" value={settings.promo_headline} onChange={(e) => patch({ promo_headline: e.target.value })} />
        </div>
        <div>
          <label className="input-label" htmlFor="promo_text">Text <span className="text-ink-400 font-normal">(blank line between paragraphs)</span></label>
          <textarea id="promo_text" rows={5} className="input-field" value={settings.promo_text} onChange={(e) => patch({ promo_text: e.target.value })} />
        </div>
      </fieldset>

      {/* FAQs */}
      <fieldset className="card-line rounded-sm p-6 space-y-4">
        <legend className="eyebrow">Frequently asked questions</legend>
        {settings.faqs.map((faq, i) => (
          <div key={i} className="border border-ink-100 rounded-sm p-4 space-y-2">
            <input
              className="input-field text-sm font-medium"
              placeholder="Question"
              value={faq.question}
              onChange={(e) => patch({ faqs: settings.faqs.map((f, j) => (j === i ? { ...f, question: e.target.value } : f)) })}
            />
            <textarea
              rows={3}
              className="input-field text-sm"
              placeholder="Answer"
              value={faq.answer}
              onChange={(e) => patch({ faqs: settings.faqs.map((f, j) => (j === i ? { ...f, answer: e.target.value } : f)) })}
            />
            <button
              type="button"
              onClick={() => patch({ faqs: settings.faqs.filter((_, j) => j !== i) })}
              className="text-xs text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
        <div className="border border-dashed border-ink-200 rounded-sm p-4 space-y-2">
          <input className="input-field text-sm" placeholder="New question" value={newFaq.question} onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })} />
          <textarea rows={2} className="input-field text-sm" placeholder="New answer" value={newFaq.answer} onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })} />
          <button
            type="button"
            className="btn-ghost text-coral-600"
            onClick={() => {
              if (newFaq.question.trim() && newFaq.answer.trim()) {
                patch({ faqs: [...settings.faqs, newFaq] });
                setNewFaq({ question: '', answer: '' });
              }
            }}
          >
            <Plus className="h-4 w-4" /> Add FAQ
          </button>
        </div>
      </fieldset>

      {/* Policies */}
      <fieldset className="card-line rounded-sm p-6 space-y-4">
        <legend className="eyebrow">Policies</legend>
        <div>
          <label className="input-label" htmlFor="travel_policy">Travel &amp; expense policy</label>
          <textarea id="travel_policy" rows={3} className="input-field text-sm" value={settings.travel_policy} onChange={(e) => patch({ travel_policy: e.target.value })} />
        </div>
        <div>
          <label className="input-label" htmlFor="service_area">Service-area policy</label>
          <textarea id="service_area" rows={3} className="input-field text-sm" value={settings.service_area_policy} onChange={(e) => patch({ service_area_policy: e.target.value })} />
        </div>
      </fieldset>

      {/* Categories */}
      <fieldset className="card-line rounded-sm p-6 space-y-4">
        <legend className="eyebrow">Article categories</legend>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <span key={c.id} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-ink-200 rounded-full text-sm">
              {c.name}
              <button type="button" onClick={() => removeCategory(c.id)} aria-label={`Deactivate ${c.name}`} className="text-ink-400 hover:text-red-600">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <input
            className="input-field flex-1"
            placeholder="New category name"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
          <button type="button" onClick={addCategory} className="btn-secondary !py-2 text-sm">
            <Plus className="h-4 w-4" /> Add
          </button>
        </div>
      </fieldset>

      {/* Experience attributes */}
      <fieldset className="card-line rounded-sm p-6 space-y-4">
        <legend className="eyebrow">Experience Report attributes</legend>
        <div className="divide-y divide-ink-100">
          {attributes.map((a) => (
            <div key={a.id} className="py-2.5 flex items-center justify-between gap-3 text-sm">
              <div>
                <p className="font-medium text-ink-900">{a.label}</p>
                <p className="text-xs text-ink-500">
                  {a.field_type}
                  {a.select_options?.length ? ` · ${a.select_options.join(' / ')}` : ''}
                </p>
              </div>
              <button type="button" onClick={() => removeAttribute(a.id)} aria-label={`Deactivate ${a.label}`} className="text-ink-400 hover:text-red-600">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        <div className="border border-dashed border-ink-200 rounded-sm p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input className="input-field text-sm" placeholder="Attribute label (e.g. Noise Level)" value={newAttr.label} onChange={(e) => setNewAttr({ ...newAttr, label: e.target.value })} />
          <select className="input-field text-sm" value={newAttr.field_type} onChange={(e) => setNewAttr({ ...newAttr, field_type: e.target.value })}>
            <option value="boolean">Yes / No</option>
            <option value="text">Free text</option>
            <option value="select">Choice list</option>
          </select>
          {newAttr.field_type === 'select' && (
            <input
              className="input-field text-sm sm:col-span-2"
              placeholder="Choices, comma separated (e.g. Quiet, Moderate, Loud)"
              value={newAttr.select_options}
              onChange={(e) => setNewAttr({ ...newAttr, select_options: e.target.value })}
            />
          )}
          <button type="button" onClick={addAttribute} className="btn-secondary !py-2 text-sm sm:col-span-2">
            <Plus className="h-4 w-4" /> Add attribute
          </button>
        </div>
      </fieldset>
    </div>
  );
}
