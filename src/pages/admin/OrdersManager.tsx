import { useEffect, useState, useCallback } from 'react';
import { Loader2, ChevronDown } from 'lucide-react';
import { supabase } from '../../services/supabase';
import { ORDER_STATUS_LABELS, ORDER_STATUS_ORDER } from '../../types';
import type { Order, OrderStatus } from '../../types';

type OrderPaymentRow = {
  id: string;
  amount_cents: number;
  currency: string;
  status: string;
  stripe_session_id: string | null;
  stripe_payment_intent_id: string | null;
  created_at: string;
};

type OrderWithPayments = Order & { order_payments?: OrderPaymentRow[] };

const ACTIVE_STATUSES: OrderStatus[] = [
  'payment_received', 'awaiting_scheduling', 'scheduled', 'content_in_progress', 'ready_for_publication', 'published',
];

export default function OrdersManager() {
  const [orders, setOrders] = useState<OrderWithPayments[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'active' | 'all'>('active');
  const [expanded, setExpanded] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const query = supabase
      .from('orders')
      .select('*, order_payments ( id, amount_cents, currency, status, stripe_session_id, stripe_payment_intent_id, created_at )')
      .order('created_at', { ascending: false });
    if (filter === 'active') {
      query.in('status', ACTIVE_STATUSES.map((s) => s));
    }
    const { data } = await query;
    setOrders((data as unknown as OrderWithPayments[]) ?? []);
    setLoading(false);
  }, [filter]);

  useEffect(() => {
    load();
  }, [load]);

  async function updateOrder(order: Order, patch: Partial<Order>) {
    const { error } = await supabase
      .from('orders')
      .update({ ...patch, updated_at: new Date().toISOString() })
      .eq('id', order.id);
    if (error) {
      window.alert('Could not save the order. Please try again.');
      return;
    }
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl font-semibold text-ink-900">Orders</h1>
        <div className="flex items-center gap-2">
          {(['active', 'all'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
                filter === f ? 'bg-ink-900 text-white border-ink-900' : 'bg-white text-ink-600 border-ink-200 hover:border-ink-900'
              }`}
            >
              {f === 'active' ? 'Active' : 'All'}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="py-20 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-coral-500" /></div>
      ) : orders.length === 0 ? (
        <div className="card-line rounded-sm p-10 text-center">
          <p className="text-ink-600">No {filter === 'active' ? 'active ' : ''}orders yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => {
            const payment = order.order_payments?.[0];
            const paid = payment && payment.status === 'succeeded';
            const isOpen = expanded === order.id;
            return (
              <div key={order.id} className="card-line rounded-sm overflow-hidden">
                <button
                  type="button"
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-cream/60 transition-colors"
                  onClick={() => setExpanded(isOpen ? null : order.id)}
                  aria-expanded={isOpen}
                >
                  <div className="min-w-0">
                    <p className="font-medium text-ink-900 truncate">{order.business_name}</p>
                    <p className="text-xs text-ink-500">
                      {order.package_slug} · {order.contact_name} · {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className={`text-xs px-2.5 py-1 rounded-full whitespace-nowrap ${
                      paid ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {ORDER_STATUS_LABELS[order.status]}
                    </span>
                    <ChevronDown className={`h-4 w-4 text-ink-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-ink-100 px-5 py-5 bg-white">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-4 text-sm">
                        <div>
                          <p className="eyebrow mb-2">Customer</p>
                          <dl className="space-y-1 text-ink-700">
                            <div><dt className="inline text-ink-500">Contact: </dt><dd className="inline">{order.contact_name}</dd></div>
                            <div><dt className="inline text-ink-500">Email: </dt><dd className="inline"><a href={`mailto:${order.contact_email}`} className="text-coral-600">{order.contact_email}</a></dd></div>
                            {order.contact_phone && <div><dt className="inline text-ink-500">Phone: </dt><dd className="inline">{order.contact_phone}</dd></div>}
                            {order.business_address && <div><dt className="inline text-ink-500">Address: </dt><dd className="inline">{order.business_address}</dd></div>}
                            {order.business_website && (
                              <div><dt className="inline text-ink-500">Website: </dt>
                              <dd className="inline"><a href={order.business_website} target="_blank" rel="noopener noreferrer" className="text-coral-600">{order.business_website}</a></dd></div>
                            )}
                            {order.social_links.length > 0 && (
                              <div><dt className="inline text-ink-500">Socials: </dt><dd className="inline">{order.social_links.join(', ')}</dd></div>
                            )}
                          </dl>
                        </div>
                        {order.business_description && (
                          <div>
                            <p className="eyebrow mb-1">Description</p>
                            <p className="text-ink-700 leading-relaxed whitespace-pre-line">{order.business_description}</p>
                          </div>
                        )}
                        {order.notes && (
                          <div>
                            <p className="eyebrow mb-1">Customer notes</p>
                            <p className="text-ink-700 leading-relaxed whitespace-pre-line">{order.notes}</p>
                          </div>
                        )}
                        {order.photos_urls.length > 0 && (
                          <div>
                            <p className="eyebrow mb-2">Photos ({order.photos_urls.length})</p>
                            <div className="flex flex-wrap gap-2">
                              {order.photos_urls.map((url, i) => (
                                <a key={i} href={url} target="_blank" rel="noopener noreferrer">
                                  <img src={url} alt="" className="h-16 w-16 object-cover rounded-sm border border-ink-100" />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="input-label">Status</label>
                          <select
                            className="input-field"
                            value={order.status}
                            onChange={(e) => updateOrder(order, { status: e.target.value as OrderStatus })}
                          >
                            {ORDER_STATUS_ORDER.map((s) => (
                              <option key={s} value={s}>{ORDER_STATUS_LABELS[s]}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="input-label">Scheduled visit date</label>
                          <input
                            type="date"
                            className="input-field"
                            value={order.scheduled_visit_date ?? ''}
                            onChange={(e) => updateOrder(order, { scheduled_visit_date: e.target.value || null })}
                          />
                        </div>
                        <div>
                          <label className="input-label">Internal notes</label>
                          <textarea
                            rows={3}
                            className="input-field text-sm"
                            defaultValue={order.internal_notes ?? ''}
                            onBlur={(e) => e.target.value !== (order.internal_notes ?? '') && updateOrder(order, { internal_notes: e.target.value })}
                            placeholder="Only visible to admins."
                          />
                        </div>
                        <div className="bg-cream rounded-sm p-4 text-xs text-ink-600 space-y-1">
                          <p className="font-semibold text-ink-800 mb-1">Payment</p>
                          {paid ? (
                            <>
                              <p>Amount: ${(payment.amount_cents / 100).toFixed(2)} {payment.currency.toUpperCase()}</p>
                              <p>Status: {payment.status}</p>
                              <p className="break-all">Session: {payment.stripe_session_id ?? '—'}</p>
                            </>
                          ) : (
                            <p>No verified payment recorded yet.</p>
                          )}
                          {order.eligibility_confirmed && <p className="text-green-700 pt-1">Service-area eligibility confirmed by customer.</p>}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
