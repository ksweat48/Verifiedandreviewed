import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, FileText, ImageIcon, ShoppingBag, Settings, LogOut,
  Plus, Loader2, Star, ShieldCheck, CalendarDays, DollarSign, Eye, Trash2, Pencil,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import AdminSignIn from './admin/AdminSignIn';
import ArticleEditor from './admin/ArticleEditor';
import MediaLibrary from './admin/MediaLibrary';
import OrdersManager from './admin/OrdersManager';
import SettingsManager from './admin/SettingsManager';
import { supabase } from '../services/supabase';
import { formatArticleDate } from '../services/content';
import type { Article, Order } from '../types';
import { ORDER_STATUS_LABELS } from '../types';

type Tab = 'overview' | 'articles' | 'media' | 'orders' | 'settings';

type OrderWithPayments = Order & { order_payments?: { amount_cents: number; status: string }[] };

const TABS: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'articles', label: 'Articles', icon: FileText },
  { id: 'media', label: 'Media Library', icon: ImageIcon },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'settings', label: 'Website Settings', icon: Settings },
];

function StatCard({ label, value, icon: Icon }: { label: string; value: string | number; icon: typeof DollarSign }) {
  return (
    <div className="card-line rounded-sm p-5">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs uppercase tracking-wide text-ink-500">{label}</p>
        <Icon className="h-4 w-4 text-coral-500" />
      </div>
      <p className="font-serif text-3xl font-semibold text-ink-900">{value}</p>
    </div>
  );
}

function Overview({ onNavigate }: { onNavigate: (tab: Tab) => void }) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [orders, setOrders] = useState<OrderWithPayments[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [{ data: allArticles }, { data: allOrders }] = await Promise.all([
        supabase.from('articles').select('*').order('updated_at', { ascending: false }),
        supabase.from('orders').select('*, order_payments ( amount_cents, status )').order('created_at', { ascending: false }),
      ]);
      setArticles((allArticles as Article[]) ?? []);
      setOrders((allOrders as OrderWithPayments[]) ?? []);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return <div className="py-20 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-coral-500" /></div>;
  }

  const published = articles.filter((a) => a.status === 'published').length;
  const drafts = articles.filter((a) => a.status !== 'published').length;
  const upcomingVisits = orders.filter((o) => o.status === 'scheduled' || o.status === 'content_in_progress').length;
  const newOrders = orders.filter((o) => o.status === 'pending_payment' || o.status === 'payment_received').length;
  const activeOrders = orders.filter((o) => !['completed', 'cancelled', 'refunded', 'pending_payment'].includes(o.status)).length;
  const completedOrders = orders.filter((o) => o.status === 'completed').length;
  const revenue = orders
    .flatMap((o) => o.order_payments ?? [])
    .filter((p) => p.status === 'succeeded')
    .reduce((sum, p) => sum + p.amount_cents, 0);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Published articles" value={published} icon={FileText} />
        <StatCard label="Drafts & scheduled" value={drafts} icon={Pencil} />
        <StatCard label="Upcoming visits" value={upcomingVisits} icon={CalendarDays} />
        <StatCard label="Revenue" value={`$${(revenue / 100).toFixed(0)}`} icon={DollarSign} />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="New orders" value={newOrders} icon={ShoppingBag} />
        <StatCard label="Active orders" value={activeOrders} icon={Loader2} />
        <StatCard label="Completed orders" value={completedOrders} icon={Star} />
        <StatCard label="Total articles" value={articles.length} icon={Eye} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-line rounded-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-lg font-semibold text-ink-900">Recent articles</h2>
            <button onClick={() => onNavigate('articles')} className="text-sm font-medium text-coral-600 hover:text-coral-700">View all</button>
          </div>
          {articles.length === 0 ? (
            <p className="text-sm text-ink-500">No articles yet. Create your first one.</p>
          ) : (
            <ul className="divide-y divide-ink-100">
              {articles.slice(0, 5).map((a) => (
                <li key={a.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink-900 truncate">{a.headline}</p>
                    <p className="text-xs text-ink-500">
                      {a.status === 'published' ? `Published ${formatArticleDate(a.published_at)}` : a.status}
                    </p>
                  </div>
                  {a.badge !== 'none' && (
                    a.badge === 'verified'
                      ? <ShieldCheck className="h-4 w-4 text-coral-500 flex-shrink-0" />
                      : <Star className="h-4 w-4 text-ink-400 flex-shrink-0" />
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card-line rounded-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-lg font-semibold text-ink-900">Recent orders</h2>
            <button onClick={() => onNavigate('orders')} className="text-sm font-medium text-coral-600 hover:text-coral-700">View all</button>
          </div>
          {orders.length === 0 ? (
            <p className="text-sm text-ink-500">No orders yet.</p>
          ) : (
            <ul className="divide-y divide-ink-100">
              {orders.slice(0, 5).map((o) => (
                <li key={o.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink-900 truncate">{o.business_name}</p>
                    <p className="text-xs text-ink-500">{o.package_slug} · {new Date(o.created_at).toLocaleDateString()}</p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-ink-100 text-ink-700 flex-shrink-0">
                    {ORDER_STATUS_LABELS[o.status]}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function ArticlesManager() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Article | 'new' | null>(null);

  async function load() {
    setLoading(true);
    const { data } = await supabase
      .from('articles')
      .select('id, slug, headline, business_name, badge, status, is_featured, published_at, updated_at, cover_image_url, excerpt, category_id')
      .order('updated_at', { ascending: false });
    setArticles((data as unknown as Article[]) ?? []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(article: Article) {
    if (!window.confirm(`Delete "${article.headline}"? This cannot be undone.`)) return;
    const { error } = await supabase.from('articles').delete().eq('id', article.id);
    if (error) {
      window.alert('Could not delete the article. Please try again.');
      return;
    }
    load();
  }

  async function handleTogglePublish(article: Article) {
    const publishing = article.status !== 'published';
    const updates: Partial<Article> = publishing
      ? { status: 'published', published_at: article.published_at ?? new Date().toISOString() }
      : { status: 'draft' };
    const { error } = await supabase.from('articles').update(updates).eq('id', article.id);
    if (error) {
      window.alert('Could not update the article. Please try again.');
      return;
    }
    load();
  }

  async function handleSetFeatured(article: Article) {
    if (article.status !== 'published') {
      window.alert('Only published articles can be featured on the homepage.');
      return;
    }
    await supabase.from('articles').update({ is_featured: false }).eq('is_featured', true);
    const { error } = await supabase.from('articles').update({ is_featured: true }).eq('id', article.id);
    if (error) {
      window.alert('Could not set the featured article. Please try again.');
    }
    load();
  }

  if (editing) {
    return (
      <ArticleEditor
        article={editing === 'new' ? null : editing}
        onClose={() => {
          setEditing(null);
          load();
        }}
      />
    );
  }

  if (loading) {
    return <div className="py-20 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-coral-500" /></div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl font-semibold text-ink-900">Articles</h1>
        <button onClick={() => setEditing('new')} className="btn-primary !py-2 text-sm">
          <Plus className="h-4 w-4" /> New article
        </button>
      </div>

      {articles.length === 0 ? (
        <div className="card-line rounded-sm p-10 text-center">
          <p className="text-ink-600 mb-4">No articles yet.</p>
          <button onClick={() => setEditing('new')} className="btn-primary">Create your first article</button>
        </div>
      ) : (
        <div className="card-line rounded-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-100 bg-ink-50 text-left">
                <th className="px-4 py-3 font-medium text-ink-600">Article</th>
                <th className="px-4 py-3 font-medium text-ink-600 hidden md:table-cell">Status</th>
                <th className="px-4 py-3 font-medium text-ink-600 hidden md:table-cell">Badge</th>
                <th className="px-4 py-3 font-medium text-ink-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {articles.map((a) => (
                <tr key={a.id} className="hover:bg-cream/60">
                  <td className="px-4 py-3">
                    <p className="font-medium text-ink-900 flex items-center gap-2">
                      {a.headline}
                      {a.is_featured && (
                        <span className="text-[10px] font-bold uppercase tracking-wide bg-coral-100 text-coral-700 px-1.5 py-0.5 rounded">
                          Featured
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-ink-500">{a.business_name}</p>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      a.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    {a.badge === 'verified' ? 'Verified & Reviewed' : a.badge === 'reviewed' ? 'Reviewed' : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      {a.status === 'published' && (
                        <Link to={`/reviews/${a.slug}`} target="_blank" title="Preview" className="p-2 text-ink-500 hover:text-coral-600 rounded-sm">
                          <Eye className="h-4 w-4" />
                        </Link>
                      )}
                      <button onClick={() => setEditing(a)} title="Edit" className="p-2 text-ink-500 hover:text-coral-600 rounded-sm">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleTogglePublish(a)}
                        title={a.status === 'published' ? 'Unpublish' : 'Publish'}
                        className="px-2.5 py-1.5 text-xs font-medium border border-ink-200 rounded-sm hover:border-ink-900 transition-colors"
                      >
                        {a.status === 'published' ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        onClick={() => handleSetFeatured(a)}
                        title="Feature on homepage"
                        className="px-2.5 py-1.5 text-xs font-medium border border-ink-200 rounded-sm hover:border-coral-500 hover:text-coral-600 transition-colors"
                      >
                        <Star className="h-3.5 w-3.5" />
                      </button>
                      <button onClick={() => handleDelete(a)} title="Delete" className="p-2 text-ink-400 hover:text-red-600 rounded-sm">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function AdminPage() {
  const { session, isAdmin, loading, signOut } = useAuth();
  const [tab, setTab] = useState<Tab>('overview');

  useEffect(() => {
    document.title = 'Admin | Verified & Reviewed';
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-coral-500" />
      </main>
    );
  }

  if (!session) {
    return <AdminSignIn />;
  }

  if (!isAdmin) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <h1 className="font-serif text-2xl font-semibold text-ink-900 mb-3">Access restricted</h1>
          <p className="text-sm text-ink-600 mb-6">
            This account is not authorized as an administrator. If you believe this is a mistake, contact the site owner.
          </p>
          <button onClick={signOut} className="btn-secondary">Sign out</button>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-60 bg-ink-900 text-ink-100 flex-shrink-0">
        <div className="px-5 py-6 border-b border-ink-800">
          <p className="font-serif font-semibold text-white">V&amp;R Admin</p>
          <p className="text-xs text-ink-400 mt-1 truncate">{session.user.email}</p>
        </div>
        <nav className="flex-1 py-4" aria-label="Admin navigation">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`w-full flex items-center gap-3 px-5 py-2.5 text-sm transition-colors ${
                tab === t.id ? 'bg-ink-800 text-white font-medium' : 'text-ink-300 hover:text-white hover:bg-ink-800/50'
              }`}
            >
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-ink-800">
          <Link to="/" className="flex items-center gap-2 text-xs text-ink-400 hover:text-white transition-colors mb-3">
            ← View live site
          </Link>
          <button onClick={signOut} className="flex items-center gap-2 text-sm text-ink-300 hover:text-white transition-colors">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 inset-x-0 z-40 bg-ink-900 text-white">
        <div className="flex items-center justify-between px-4 h-14">
          <span className="font-serif font-semibold">V&amp;R Admin</span>
          <div className="flex items-center gap-2">
            <Link to="/" className="text-xs text-ink-300 hover:text-white">Site</Link>
            <button onClick={signOut} aria-label="Sign out"><LogOut className="h-4 w-4" /></button>
          </div>
        </div>
        <div className="flex overflow-x-auto border-t border-ink-800">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-1.5 px-4 py-2.5 text-xs whitespace-nowrap ${
                tab === t.id ? 'text-coral-400 border-b-2 border-coral-400 font-medium' : 'text-ink-300'
              }`}
            >
              <t.icon className="h-3.5 w-3.5" /> {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pt-28 md:pt-0">
        <main className="p-4 md:p-8 max-w-5xl mx-auto">
          {tab === 'overview' && <Overview onNavigate={setTab} />}
          {tab === 'articles' && <ArticlesManager />}
          {tab === 'media' && <MediaLibrary />}
          {tab === 'orders' && <OrdersManager />}
          {tab === 'settings' && <SettingsManager />}
        </main>
      </div>
    </div>
  );
}
