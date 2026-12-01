import CrudPage, { type Column, type FieldDef } from './CrudPage';

const columns: Column[] = [
  { key: 'title', label: 'Title' },
  { key: 'description', label: 'Description' },
  { key: 'sort_order', label: 'Order' },
];

const fields: FieldDef[] = [
  { key: 'title', label: 'Title', type: 'text', placeholder: 'Senior by default' },
  { key: 'description', label: 'Description', type: 'textarea', placeholder: 'Value description' },
  { key: 'sort_order', label: 'Sort Order', type: 'number' },
];

export default function AdminValues() {
  return <CrudPage table="team_values" title="Studio values" note="These values appear on the Studio page." columns={columns} fields={fields} />;
}
