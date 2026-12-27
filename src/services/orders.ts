import { supabase } from './supabase';
import { resizeImage } from '../utils/imageResizer';

export interface OrderSubmission {
  package_id: string;
  package_slug: string;
  business_name: string;
  business_category: string;
  contact_name: string;
  contact_email: string;
  contact_phone: string;
  business_address: string;
  business_website: string;
  social_links: string[];
  business_description: string;
  notes: string;
  eligibility_confirmed: boolean;
}

const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5MB per photo

async function uploadPhotos(orderRef: string, files: File[]): Promise<string[]> {
  if (files.length === 0) return [];
  const urls: string[] = [];
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) continue;
    const blob = file.size > MAX_PHOTO_BYTES ? await resizeImage(file, 1600, 0.85) : file;
    const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
    const path = `orders/${orderRef}/${Date.now()}-${i}.${ext}`;
    const { error } = await supabase.storage.from('media').upload(path, blob, {
      contentType: file.type,
      upsert: false,
    });
    if (error) continue;
    const { data } = supabase.storage.from('media').getPublicUrl(path);
    if (data?.publicUrl) urls.push(data.publicUrl);
  }
  return urls;
}

export async function createOrder(submission: OrderSubmission, photoFiles: File[]): Promise<{ id: string }> {
  // 1. Create the order row (insert without .select() — RLS for anon has no
  //    SELECT grant, and the id is generated client-side for photo paths).
  const orderId = crypto.randomUUID();
  const { error: insertError } = await supabase.from('orders').insert({
    id: orderId,
    status: 'pending_payment',
    package_id: submission.package_id,
    package_slug: submission.package_slug,
    business_name: submission.business_name.trim(),
    business_category: submission.business_category,
    contact_name: submission.contact_name.trim(),
    contact_email: submission.contact_email.trim().toLowerCase(),
    contact_phone: submission.contact_phone || null,
    business_address: submission.business_address || null,
    business_website: submission.business_website || null,
    social_links: submission.social_links,
    business_description: submission.business_description,
    notes: submission.notes || null,
    eligibility_confirmed: submission.eligibility_confirmed,
  });
  if (insertError) throw new Error('Could not submit your order. Please check your information and try again.');

  // 2. Upload photos if provided ($199 package).
  try {
    const urls = await uploadPhotos(orderId, photoFiles);
    if (urls.length > 0) {
      await supabase.from('orders').update({ photos_urls: urls }).eq('id', orderId);
    }
  } catch {
    // Photo upload failure should not block order creation.
  }

  return { id: orderId };
}
