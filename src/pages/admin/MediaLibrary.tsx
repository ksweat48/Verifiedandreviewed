import { useEffect, useState, useCallback } from 'react';
import { Loader2, Upload, Trash2, Image as ImageIcon, Video } from 'lucide-react';
import { supabase } from '../../services/supabase';
import { useMediaUpload } from '../../services/mediaUpload';
import type { MediaAsset } from '../../types';

export default function MediaLibrary() {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const { upload, uploading, error: uploadError } = useMediaUpload();

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from('media_assets')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(200);
    setAssets((data as MediaAsset[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    const results = await upload(files);
    if (results.length > 0) {
      await supabase.from('media_assets').insert(
        results.map((r) => ({
          kind: r.url.match(/\.(mp4|webm|mov)(\?|$)/i) ? 'video' : 'image',
          url: r.url,
        }))
      );
    }
    load();
  }

  async function handleUpdate(asset: MediaAsset, patch: Partial<MediaAsset>) {
    setSavingId(asset.id);
    const { error } = await supabase.from('media_assets').update(patch).eq('id', asset.id);
    if (error) window.alert('Could not save changes.');
    setSavingId(null);
    load();
  }

  async function handleDelete(asset: MediaAsset) {
    if (!window.confirm('Remove this media from the library? Articles using it will lose it.')) return;
    await supabase.from('media_assets').delete().eq('id', asset.id);
    // Best effort storage cleanup
    try {
      const path = asset.url.split('/storage/v1/object/public/media/')[1];
      if (path) {
        await supabase.storage.from('media').remove([decodeURIComponent(path)]);
      }
    } catch {
      /* non-fatal */
    }
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl font-semibold text-ink-900">Media Library</h1>
        <label className="btn-primary !py-2 text-sm cursor-pointer">
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Upload className="h-4 w-4" /> Upload</>}
          <input type="file" accept="image/*,video/*" multiple className="sr-only" onChange={(e) => handleUpload(e.target.files)} disabled={uploading} />
        </label>
      </div>

      {uploadError && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-sm px-4 py-3 mb-4">{uploadError}</p>
      )}

      {loading ? (
        <div className="py-20 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-coral-500" /></div>
      ) : assets.length === 0 ? (
        <div className="card-line rounded-sm p-10 text-center">
          <ImageIcon className="h-10 w-10 text-ink-300 mx-auto mb-3" />
          <p className="text-ink-600">Your media library is empty. Upload photos and videos to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {assets.map((asset) => (
            <div key={asset.id} className="card-line rounded-sm overflow-hidden">
              <div className="aspect-video bg-ink-100 flex items-center justify-center">
                {asset.kind === 'image' ? (
                  <img src={asset.url} alt={asset.alt_text || ''} className="w-full h-full object-cover" loading="lazy" />
                ) : (
                  <Video className="h-10 w-10 text-ink-300" />
                )}
              </div>
              <div className="p-4 space-y-2.5">
                <input
                  className="input-field !py-1.5 text-xs"
                  placeholder="Caption"
                  defaultValue={asset.caption ?? ''}
                  onBlur={(e) => e.target.value !== (asset.caption ?? '') && handleUpdate(asset, { caption: e.target.value })}
                />
                <input
                  className="input-field !py-1.5 text-xs"
                  placeholder="Alt text (for accessibility and SEO)"
                  defaultValue={asset.alt_text ?? ''}
                  onBlur={(e) => e.target.value !== (asset.alt_text ?? '') && handleUpdate(asset, { alt_text: e.target.value })}
                />
                <div className="flex items-center justify-between">
                  <span className="text-xs text-ink-400">
                    {new Date(asset.created_at).toLocaleDateString()} · {asset.kind}
                  </span>
                  <div className="flex items-center gap-2">
                    {savingId === asset.id && <Loader2 className="h-3 w-3 animate-spin text-coral-500" />}
                    <button
                      onClick={() => handleDelete(asset)}
                      className="p-1.5 text-ink-400 hover:text-red-600 rounded-sm"
                      aria-label="Delete media"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
