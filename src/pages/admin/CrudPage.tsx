import { type ReactNode, useState, useEffect, useCallback } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import AdminLayout from './AdminLayout';
import { supabase } from '@/lib/supabase';

export type Column = {
  key: string;
  label: string;
  render?: (row: Record<string, unknown>) => ReactNode;
};

export type FieldDef = {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'select' | 'tags' | 'checkbox';
  options?: string[];
  placeholder?: string;
};

type Row = Record<string, unknown>;

export default function CrudPage({
  table,
  title,
  columns,
  fields,
  note,
  defaultSort = 'sort_order',
  toForm,
  toRecord,
}: {
  table: string;
  title: string;
  columns: Column[];
  fields: FieldDef[];
  note?: string;
  defaultSort?: string;
  toForm?: (row: Row) => Row;
  toRecord?: (values: Row) => Row;
}) {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingRow, setEditingRow] = useState<Row | null>(null);
  const [saving, setSaving] = useState(false);
  const [formValues, setFormValues] = useState<Record<string, unknown>>({});

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    const { data, error: fetchError } = await supabase.from(table).select('*').order(defaultSort, { ascending: true });
    if (fetchError) {
      setError(fetchError.message);
    } else {
      setRows((data ?? []) as Row[]);
    }
    setLoading(false);
  }, [table, defaultSort]);

  useEffect(() => { loadData(); }, [loadData]);

  const openAdd = () => {
    setEditingRow(null);
    const empty: Record<string, unknown> = {};
    fields.forEach((f) => {
      if (f.type === 'tags') empty[f.key] = [];
      else if (f.type === 'checkbox') empty[f.key] = false;
      else if (f.type === 'number') empty[f.key] = 0;
      else empty[f.key] = '';
    });
    setFormValues(empty);
    setShowModal(true);
  };

  const openEdit = (row: Row) => {
    setEditingRow(row);
    setFormValues(toForm ? toForm(row) : { ...row });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingRow(null);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const record = toRecord ? toRecord(formValues) : formValues;
      if (editingRow) {
        const { id, created_at, ...updates } = record;
        void id; void created_at;
        const { error: updateError } = await supabase.from(table).update(updates).eq('id', editingRow.id as string);
        if (updateError) throw updateError;
      } else {
        const { error: insertError } = await supabase.from(table).insert(record);
        if (insertError) throw insertError;
      }
      closeModal();
      loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    const { error: deleteError } = await supabase.from(table).delete().eq('id', id);
    if (deleteError) {
      setError(deleteError.message);
    } else {
      loadData();
    }
  };

  const updateField = (key: string, value: unknown) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
  };

  const updateTags = (key: string, value: string) => {
    const tags = value.split(',').map((t) => t.trim()).filter(Boolean);
    updateField(key, tags);
  };

  return (
    <AdminLayout title={title}>
      <div className="admin-content">
        {note && <p className="admin-note">{note}</p>}
        {error && <p style={{ color: '#c0392b', marginBottom: 16, fontSize: 14 }}>{error}</p>}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
          <button className="admin-add-btn" onClick={openAdd}><Plus size={16} /> Add new</button>
        </div>
        {loading ? (
          <p className="admin-empty">Loading...</p>
        ) : rows.length === 0 ? (
          <p className="admin-empty">No items yet. Click "Add new" to create one.</p>
        ) : (
          <div className="admin-table-scroll"><table className="admin-table">
            <thead>
              <tr>
                {columns.map((col) => <th key={col.key}>{col.label}</th>)}
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id as string}>
                  {columns.map((col) => (
                    <td key={col.key}>
                      {col.render ? col.render(row) : String(row[col.key] ?? '')}
                    </td>
                  ))}
                  <td>
                    <div className="row-actions">
                      <button onClick={() => openEdit(row)} title="Edit"><Pencil size={15} /></button>
                      <button className="delete-btn" onClick={() => handleDelete(row.id as string)} title="Delete"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table></div>
        )}
      </div>

      {showModal && (
        <div className="admin-modal-overlay" onClick={closeModal}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2>{editingRow ? 'Edit' : 'Add new'}</h2>
              <button onClick={closeModal} style={{ background: 'none', border: 0, cursor: 'pointer', color: '#898795' }}><X size={20} /></button>
            </div>
            <div className="admin-form">
              {fields.map((field) => (
                <div key={field.key}>
                  {field.type === 'checkbox' ? (
                    <label><span>{field.label}</span><input type="checkbox" checked={formValues[field.key] === true} onChange={(e) => updateField(field.key, e.target.checked)} /></label>
                  ) : field.type === 'textarea' ? (
                    <label>
                      <span>{field.label}</span>
                      <textarea
                        value={String(formValues[field.key] ?? '')}
                        onChange={(e) => updateField(field.key, e.target.value)}
                        placeholder={field.placeholder}
                      />
                    </label>
                  ) : field.type === 'select' ? (
                    <label>
                      <span>{field.label}</span>
                      <select value={String(formValues[field.key] ?? '')} onChange={(e) => updateField(field.key, e.target.value)}>
                        <option value="">Select...</option>
                        {field.options?.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                      </select>
                    </label>
                  ) : field.type === 'tags' ? (
                    <label>
                      <span>{field.label} (comma-separated)</span>
                      <input
                        type="text"
                        value={Array.isArray(formValues[field.key]) ? (formValues[field.key] as string[]).join(', ') : ''}
                        onChange={(e) => updateTags(field.key, e.target.value)}
                        placeholder={field.placeholder}
                      />
                    </label>
                  ) : (
                    <label>
                      <span>{field.label}</span>
                      <input
                        type={field.type}
                        value={String(formValues[field.key] ?? '')}
                        onChange={(e) => updateField(field.key, field.type === 'number' ? Number(e.target.value) : e.target.value)}
                        placeholder={field.placeholder}
                      />
                    </label>
                  )}
                </div>
              ))}
              <div className="admin-form-actions">
                <button className="admin-btn admin-btn-secondary" onClick={closeModal}>Cancel</button>
                <button className="admin-btn admin-btn-primary" onClick={handleSave} disabled={saving}>
                  {saving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
