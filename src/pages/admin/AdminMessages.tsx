import { useEffect, useState, useCallback } from 'react';
import { Trash2, Mail, Clock, X, Reply, ArrowUpRight } from 'lucide-react';
import AdminLayout from './AdminLayout';
import { supabase, updateMessageStatus, sendReplyEmail, type ContactMessage, type MessageStatus } from '@/lib/supabase';

const statusConfig: Record<MessageStatus, { label: string; className: string }> = {
  new: { label: 'New', className: 'status-new' },
  read: { label: 'Read', className: 'status-read' },
  replied: { label: 'Replied', className: 'status-replied' },
  archived: { label: 'Archived', className: 'status-archived' },
};

const statusOrder: MessageStatus[] = ['new', 'read', 'replied', 'archived'];

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const [filter, setFilter] = useState<MessageStatus | 'all'>('all');
  const [replyText, setReplyText] = useState('');
  const [replySending, setReplySending] = useState(false);
  const [replySent, setReplySent] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    const { data, error: fetchError } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });
    if (fetchError) {
      setError(fetchError.message);
    } else {
      setMessages((data ?? []) as ContactMessage[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this message?')) return;
    const { error: deleteError } = await supabase.from('contact_messages').delete().eq('id', id);
    if (deleteError) {
      setError(deleteError.message);
    } else {
      setSelected(null);
      loadData();
    }
  };

  const handleStatusChange = async (id: string, status: MessageStatus) => {
    try {
      await updateMessageStatus(id, status);
      setMessages((prev) => prev.map((m) => m.id === id ? { ...m, status } : m));
      if (selected?.id === id) setSelected((prev) => prev ? { ...prev, status } : prev);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status');
    }
  };

  const openMessage = async (msg: ContactMessage) => {
    setSelected(msg);
    setReplyText('');
    setReplySent(false);
    if (msg.status === 'new') {
      await handleStatusChange(msg.id, 'read');
    }
  };

  const handleReply = async () => {
    if (!selected || !replyText.trim()) return;
    setReplySending(true);
    setError('');
    try {
      await sendReplyEmail({
        to: selected.email,
        subject: 'Re: Your message to BoldSync',
        body: replyText,
        original_message: selected.message,
      });
      setReplySent(true);
      await handleStatusChange(selected.id, 'replied');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send reply');
    } finally {
      setReplySending(false);
    }
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
      ' · ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  const filtered = filter === 'all' ? messages : messages.filter((m) => m.status === filter);

  const counts = {
    all: messages.length,
    new: messages.filter((m) => m.status === 'new').length,
    read: messages.filter((m) => m.status === 'read').length,
    replied: messages.filter((m) => m.status === 'replied').length,
    archived: messages.filter((m) => m.status === 'archived').length,
  };

  return (
    <AdminLayout title="Contact Messages">
      <div className="message-filters">
        {(['all', ...statusOrder] as const).map((s) => (
          <button
            key={s}
            className={`filter-chip ${filter === s ? 'active' : ''}`}
            onClick={() => setFilter(s)}
          >
            {s === 'all' ? 'All' : statusConfig[s].label}
            <span className="filter-count">{counts[s]}</span>
          </button>
        ))}
      </div>

      <div className="admin-content">
        {error && <p style={{ color: '#c0392b', marginBottom: 16, fontSize: 14 }}>{error}</p>}
        {loading ? (
          <p className="admin-empty">Loading...</p>
        ) : filtered.length === 0 ? (
          <p className="admin-empty">No messages in this category.</p>
        ) : (
          filtered.map((msg) => (
            <div
              className={`message-card message-card-clickable ${msg.status === 'new' ? 'message-unread' : ''}`}
              key={msg.id}
              onClick={() => openMessage(msg)}
            >
              <div className="message-header">
                <span className="message-name">
                  {msg.status === 'new' && <span className="unread-dot" />}
                  {msg.name}
                </span>
                <div className="message-meta">
                  <span className={`status-pill ${statusConfig[msg.status].className}`}>{statusConfig[msg.status].label}</span>
                  <span className="admin-badge">{msg.form_type}</span>
                  <span><Clock size={12} style={{ display: 'inline', marginRight: 4 }} />{formatDate(msg.created_at)}</span>
                </div>
              </div>
              <p className="message-body message-preview">{msg.message}</p>
              <div className="message-footer">
                <span className="message-email"><Mail size={14} style={{ display: 'inline', marginRight: 6, color: '#898795' }} />{msg.email}</span>
                <ArrowUpRight size={16} style={{ color: '#898795' }} />
              </div>
            </div>
          ))
        )}
      </div>

      {selected && (
        <div className="admin-modal-overlay" onClick={() => setSelected(null)}>
          <div className="message-detail-modal" onClick={(e) => e.stopPropagation()}>
            <div className="message-detail-header">
              <div>
                <h2>{selected.name}</h2>
                <a href={`mailto:${selected.email}`} className="message-detail-email">{selected.email}</a>
              </div>
              <button className="message-detail-close" onClick={() => setSelected(null)}><X size={20} /></button>
            </div>

            <div className="message-detail-meta">
              <span className={`status-pill ${statusConfig[selected.status].className}`}>{statusConfig[selected.status].label}</span>
              <span className="admin-badge">{selected.form_type}</span>
              <span className="message-detail-date"><Clock size={12} style={{ display: 'inline', marginRight: 4 }} />{formatDate(selected.created_at)}</span>
            </div>

            <div className="message-detail-body">
              <p>{selected.message}</p>
            </div>

            <div className="message-detail-status">
              <span className="detail-label">Status:</span>
              <select
                value={selected.status}
                onChange={(e) => handleStatusChange(selected.id, e.target.value as MessageStatus)}
                className="status-select"
              >
                {statusOrder.map((s) => <option key={s} value={s}>{statusConfig[s].label}</option>)}
              </select>
            </div>

            <div className="reply-section">
              <div className="reply-header">
                <Reply size={16} />
                <span>Reply by email</span>
              </div>
              <textarea
                className="reply-textarea"
                placeholder="Type your reply here..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
              />
              <div className="reply-actions">
                {replySent && <span className="reply-confirmation">Reply sent successfully.</span>}
                <button
                  className="admin-btn admin-btn-primary"
                  onClick={handleReply}
                  disabled={!replyText.trim() || replySending}
                >
                  {replySending ? 'Sending...' : <><Reply size={15} /> Send reply</>}
                </button>
              </div>
            </div>

            <div className="message-detail-actions">
              <button className="message-delete" onClick={() => handleDelete(selected.id)}><Trash2 size={14} /> Delete message</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
