import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowUpRight } from 'lucide-react';
import AdminLayout from './AdminLayout';
import { supabase, fetchUnreadMessageCount } from '@/lib/supabase';

type Counts = {
  projects: number;
  services: number;
  clients: number;
  values: number;
  messages: number;
};

export default function AdminDashboard() {
  const [counts, setCounts] = useState<Counts | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [unread, setUnread] = useState(0);
  const [recentMessages, setRecentMessages] = useState<{ id: string; name: string; form_type: string; status: string; created_at: string }[]>([]);

  useEffect(() => {
    const tables = ['projects', 'services', 'clients', 'team_values', 'contact_messages'];
    Promise.all(tables.map((t) => {
      const query = supabase.from(t).select('*', { count: 'exact', head: true });
      return t === 'projects' ? query.eq('is_published', true) : query;
    })).then((results) => {
      if (results.some(({ error }) => error)) { setLoadError(true); return; }
      setCounts({
        projects: results[0].count ?? 0,
        services: results[1].count ?? 0,
        clients: results[2].count ?? 0,
        values: results[3].count ?? 0,
        messages: results[4].count ?? 0,
      });
    });

    fetchUnreadMessageCount().then(setUnread).catch(() => {});

    supabase.from('contact_messages').select('id, name, form_type, status, created_at').order('created_at', { ascending: false }).limit(5).then(({ data, error }) => {
      if (error) { setLoadError(true); return; }
      setRecentMessages((data ?? []) as { id: string; name: string; form_type: string; status: string; created_at: string }[]);
    });
  }, []);

  const cards = [
    { label: 'Published projects', value: counts?.projects, to: '/admin/projects' },
    { label: 'Services', value: counts?.services, to: '/admin/services' },
    { label: 'Client proof', value: counts?.clients, to: '/admin/clients' },
    { label: 'Studio values', value: counts?.values, to: '/admin/values' },
  ];

  return (
    <AdminLayout title="Website dashboard">
      <p className="admin-note">Manage the public portfolio, services, client proof and studio values, and track quote inquiries.</p>
      {loadError && <p className="admin-note" role="alert">Some dashboard data could not be loaded. Check the Supabase connection and migrations.</p>}
      {unread > 0 && (
        <Link to="/admin/messages" className="unread-banner">
          <Mail size={20} />
          <span>You have {unread} new message{unread > 1 ? 's' : ''} — click to view</span>
          <ArrowUpRight size={18} />
        </Link>
      )}

      <div className="admin-stat-row">
        {cards.map((card) => (
          <Link className="admin-stat-card admin-stat-card-link" key={card.label} to={card.to}>
            <div className="stat-num">{card.value ?? '—'}</div>
            <div className="stat-lbl">{card.label}</div>
          </Link>
        ))}
        <Link to="/admin/messages" className="admin-stat-card admin-stat-card-link">
          <div className="stat-num">{counts?.messages ?? '—'}</div>
          <div className="stat-lbl">Messages {unread > 0 && <span className="unread-inline">({unread} new)</span>}</div>
        </Link>
      </div>

      <div className="admin-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ color: 'var(--navy)', fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, fontWeight: 700 }}>Recent inquiries</h2>
          <Link to="/admin/messages" className="text-link" style={{ fontSize: 13, color: 'var(--navy)' }}>View all <ArrowUpRight size={15} style={{ display: 'inline' }} /></Link>
        </div>
        {recentMessages.length === 0 ? (
          <p className="admin-empty"> {loadError ? 'Inquiries unavailable.' : 'No inquiries yet.'}</p>
        ) : (
          recentMessages.map((msg, i) => (
            <Link to="/admin/messages" key={msg.id} className="dashboard-message-row" style={{ borderBottom: i < recentMessages.length - 1 ? '1px solid var(--line)' : 'none' }}>
              <span className="dashboard-message-name">
                {msg.status === 'new' && <span className="unread-dot" />}
                {msg.name}
              </span>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <span className="admin-badge">{msg.form_type}</span>
                <span style={{ color: '#898795', fontFamily: "'DM Mono', monospace", fontSize: 11 }}>{new Date(msg.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              </div>
            </Link>
          ))
        )}
      </div>
    </AdminLayout>
  );
}
