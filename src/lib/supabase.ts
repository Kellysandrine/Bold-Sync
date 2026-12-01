import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export const hasBackend = Boolean(supabaseUrl && supabaseAnonKey);
export const supabase = createClient(supabaseUrl || 'http://localhost:54321', supabaseAnonKey || 'unconfigured');

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tone: string;
  mobile_image: string;
  video_url?: string;
  brief: string;
  scope: string;
  is_published: boolean;
  year: string;
  tags: string[];
  sort_order: number;
};

export type Service = {
  id: string;
  number: string;
  title: string;
  detail: string;
  description: string;
  includes: string[];
  image: string;
  tone: string;
  sort_order: number;
};

export type Stat = {
  id: string;
  number: string;
  label: string;
  sub: string;
  sort_order: number;
};

export type TeamValue = {
  id: string;
  title: string;
  description: string;
  sort_order: number;
};

export type Client = {
  id: string;
  name: string;
  url: string;
  sort_order: number;
};

export type MessageStatus = 'new' | 'read' | 'replied' | 'archived';

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  form_type: string;
  status: MessageStatus;
  created_at: string;
};

export async function fetchProjects(): Promise<Project[]> {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as Project[];
}

export async function fetchServices(): Promise<Service[]> {
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as Service[];
}

export async function fetchStats(): Promise<Stat[]> {
  const { data, error } = await supabase
    .from('stats')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as Stat[];
}

export async function fetchTeamValues(): Promise<TeamValue[]> {
  const { data, error } = await supabase
    .from('team_values')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as TeamValue[];
}

export async function fetchClients(): Promise<Client[]> {
  const { data, error } = await supabase
    .from('clients')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as Client[];
}

export async function fetchContactMessages(): Promise<ContactMessage[]> {
  const { data, error } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as ContactMessage[];
}

export async function fetchUnreadMessageCount(): Promise<number> {
  const { count, error } = await supabase
    .from('contact_messages')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'new');
  if (error) throw error;
  return count ?? 0;
}

export async function updateMessageStatus(id: string, status: MessageStatus): Promise<void> {
  const { error } = await supabase.from('contact_messages').update({ status }).eq('id', id);
  if (error) throw error;
}

export async function submitContactMessage(params: {
  name: string;
  email: string;
  message: string;
  form_type: string;
}): Promise<void> {
  if (!hasBackend) throw new Error('Contact form is not configured');
  const { error } = await supabase.from('contact_messages').insert(params);
  if (error) throw error;

  // The database INSERT webhook sends the inquiry notification server-side.
}

export async function sendReplyEmail(params: {
  to: string;
  subject: string;
  body: string;
  original_message?: string;
}): Promise<void> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) throw new Error('Sign in again before replying.');
  const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-email`;
  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${session.access_token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      type: 'reply',
      to: params.to,
      subject: params.subject,
      body: params.body,
      original_message: params.original_message,
    }),
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error((data as { error?: string }).error ?? `Request failed (${response.status})`);
  }
}

// === Admin CRUD helpers ===

export async function adminInsert(table: string, record: Record<string, unknown>) {
  const { data, error } = await supabase.from(table).insert(record).select().single();
  if (error) throw error;
  return data;
}

export async function adminUpdate(table: string, id: string, updates: Record<string, unknown>) {
  const { data, error } = await supabase.from(table).update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function adminDelete(table: string, id: string) {
  const { error } = await supabase.from(table).delete().eq('id', id);
  if (error) throw error;
}

export type ClientReview = {
  id: string;
  reviewer: string;
  role: string;
  company: string;
  quote: string;
};

export async function fetchClientReviews(): Promise<ClientReview[]> {
  const { data, error } = await supabase
    .from('testimonials')
    .select('id, reviewer, role, company, quote')
    .eq('is_published', true)
    .order('sort_order', { ascending: true })
    .order('id', { ascending: true });
  if (error) throw error;
  return (data ?? []) as ClientReview[];
}
