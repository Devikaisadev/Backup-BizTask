const API_BASE_URL = 'http://localhost:5000/api';

const request = async (token, path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}/invoices${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.success) throw new Error(data.message || `Invoice API request failed (HTTP ${response.status}).`);
  return data;
};

export const fetchInvoices = async (token) => (await request(token, '/')).invoices || [];
export const createInvoice = async (token, invoice) => (await request(token, '/', { method: 'POST', body: JSON.stringify(invoice) })).invoice;
export const updateInvoice = async (token, id, invoice) => (await request(token, `/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(invoice) })).invoice;
export const updateInvoiceStatus = async (token, id, status, reason = '') =>
  (await request(token, `/${encodeURIComponent(id)}/status`, { method: 'PATCH', body: JSON.stringify({ status, reason }) })).invoice;
export const deleteInvoice = (token, id) => request(token, `/${encodeURIComponent(id)}`, { method: 'DELETE' });
export const recordInvoicePayment = async (token, id, payment) =>
  (await request(token, `/${encodeURIComponent(id)}/payments`, { method: 'POST', body: JSON.stringify(payment) })).invoice;
export const updateInvoicePayment = async (token, id, paymentId, payment) =>
  (await request(token, `/${encodeURIComponent(id)}/payments/${encodeURIComponent(paymentId)}`, { method: 'PUT', body: JSON.stringify(payment) })).invoice;
export const deleteInvoicePayment = async (token, id, paymentId) =>
  (await request(token, `/${encodeURIComponent(id)}/payments/${encodeURIComponent(paymentId)}`, { method: 'DELETE' })).invoice;
export const queueInvoiceReminder = async (token, id) =>
  (await request(token, `/${encodeURIComponent(id)}/reminders`, { method: 'POST', body: '{}' })).invoice;

const download = async (token, path, fallback) => {
  const response = await fetch(`${API_BASE_URL}/invoices${path}`, { headers: { Authorization: `Bearer ${token}` } });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || `Invoice download failed (HTTP ${response.status}).`);
  }
  const blob = await response.blob();
  const filename = response.headers.get('Content-Disposition')?.match(/filename="?([^";]+)"?/)?.[1] || fallback;
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
};

export const downloadInvoicePdf = (token, id) => download(token, `/${encodeURIComponent(id)}/pdf`, 'invoice.pdf');
export const downloadInvoiceReport = (token, spec) => {
  const params = new URLSearchParams({ ...spec, clientId: spec.clientId || 'all', status: spec.statusFilter || 'all' });
  return download(token, `/export?${params}`, `invoice-report.${spec.format}`);
};
