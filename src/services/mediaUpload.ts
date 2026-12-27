import { useState } from 'react';
import { supabase } from './supabase';
import { resizeImage } from '../utils/imageResizer';

const MAX_DIMENSION = 2000;
const QUALITY = 0.85;
const MAX_FILE_BYTES = 20 * 1024 * 1024;

export interface UploadResult {
  url: string;
  path: string;
}

export async function uploadMediaFile(file: File): Promise<UploadResult> {
  if (file.size > MAX_FILE_BYTES) {
    throw new Error(`${file.name} is larger than 20 MB.`);
  }
  const isImage = file.type.startsWith('image/');
  if (!isImage && !file.type.startsWith('video/')) {
    throw new Error(`${file.name} is not an image or video.`);
  }

  let blob: Blob = file;
  let ext = file.name.split('.').pop()?.toLowerCase() || 'bin';
  if (isImage && file.type !== 'image/gif') {
    blob = await resizeImage(file, MAX_DIMENSION, QUALITY);
    ext = 'webp';
  }

  const path = `content/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from('media').upload(path, blob, {
    contentType: isImage && ext === 'webp' ? 'image/webp' : file.type,
    upsert: false,
  });
  if (error) throw new Error(`Upload failed for ${file.name}: ${error.message}`);

  const { data } = supabase.storage.from('media').getPublicUrl(path);
  if (!data?.publicUrl) throw new Error(`Could not get URL for ${file.name}.`);
  return { url: data.publicUrl, path };
}

export async function deleteMediaFile(path: string): Promise<void> {
  const { error } = await supabase.storage.from('media').remove([path]);
  if (error) throw error;
}

export function useMediaUpload() {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function upload(files: FileList | File[]): Promise<UploadResult[]> {
    setUploading(true);
    setError('');
    const results: UploadResult[] = [];
    try {
      for (const file of Array.from(files)) {
        results.push(await uploadMediaFile(file));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
    }
    return results;
  }

  return { upload, uploading, error };
}
