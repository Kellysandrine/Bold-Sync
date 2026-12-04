import { type ReactNode, useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, Briefcase, Users, Heart, MessageSquareQuote, FileText, Mail, LogOut } from 'lucide-react';
import { supabase, fetchUnreadMessageCount } from '@/lib/supabase';

import { agreementsEnabled } from '@/lib/agreements';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/projects', label: 'Portfolio', icon: FolderKanban, end: false },
  { to: '/admin/services', label: 'Services', icon: Briefcase, end: false },
  { to: '/admin/clients', label: 'Client proof', icon: Users, end: false },
  { to: '/admin/reviews', label: 'Reviews', icon: MessageSquareQuote, end: false },
  { to: '/admin/values', label: 'Studio values', icon: Heart, end: false },
  ...(agreementsEnabled ? [{ to: '/admin/agreements', label: 'Agreements', icon: FileText, end: false }] : []),
  { to: '/admin/messages', label: 'Inquiries', icon: Mail, end: false, badge: true },
];

export default function AdminLayout({ children, title }: { children: ReactNode; title: string }) {
  const navigate = useNavigate();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    fetchUnreadMessageCount().then(setUnread).catch(() => {});

    const channel = supabase
      .channel('contact_messages_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'contact_messages' }, () => {
        fetchUnreadMessageCount().then(setUnread).catch(() => {});
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-logo">Bold<em>Sync</em></div>
        <nav className="admin-nav">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => isActive ? 'active' : ''}>
              <item.icon size={18} /> {item.label}
              {item.badge && unread > 0 && <span className="nav-badge">{unread}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <button className="admin-signout" onClick={handleSignOut}>
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </aside>
      <main className="admin-main">
        <div className="admin-header">
          <h1 className="admin-title">{title}</h1>
          <Link className="text-link" to="/">View website ↗</Link>
        </div>
        {children}
      </main>
    </div>
  );
}
