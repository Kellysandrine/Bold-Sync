import CrudPage, { type Column, type FieldDef } from './CrudPage';

const columns: Column[] = [
  { key: 'reviewer', label: 'Client name' },
  { key: 'company', label: 'Company' },
  { key: 'quote', label: 'Review' },
  { key: 'is_published', label: 'Site status', render: (row) => row.is_published ? 'Published' : 'Draft' },
  { key: 'sort_order', label: 'Order' },
];

const fields: FieldDef[] = [
  { key: 'reviewer', label: 'Client name', type: 'text' },
  { key: 'role', label: 'Role (optional)', type: 'text' },
  { key: 'company', label: 'Company (optional)', type: 'text' },
  { key: 'quote', label: 'Approved client quote', type: 'textarea' },
  { key: 'is_published', label: 'Show on the homepage', type: 'checkbox' },
  { key: 'sort_order', label: 'Display order', type: 'number' },
];

export default function AdminReviews() {
  return <CrudPage table="testimonials" title="Reviews"
    note="Add only client feedback you have permission to share. Drafts are private. The homepage section appears once you publish the first review."
    fields={fields} columns={columns}
    toRecord={(values) => {
      const reviewer = String(values.reviewer ?? '').trim();
      const quote = String(values.quote ?? '').trim();
      if (!reviewer || !quote) throw new Error('Add a client name and their approved quote.');
      return { ...values, reviewer, quote };
    }} />;
}
