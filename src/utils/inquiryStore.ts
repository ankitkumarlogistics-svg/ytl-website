export type InquiryStatus = 'open' | 'in_progress' | 'closed';

export interface QuoteInquiry {
  id: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  shippingMode: string;
  originLocation: string;
  destinationPort: string;
  vehicleCount: string;
  notes: string;
  status: InquiryStatus;
  adminNotes: string;
  quotedRef: string;
  createdAt: string;
  updatedAt: string;
}

export type NewQuotePayload = Omit<
  QuoteInquiry,
  'id' | 'status' | 'adminNotes' | 'quotedRef' | 'createdAt' | 'updatedAt'
>;

const INQUIRIES_STORAGE_KEY = 'ytl_quote_inquiries_v1';
const ADMIN_CREDS_STORAGE_KEY = 'ytl_admin_credentials_v1';
const SESSION_STORAGE_KEY = 'ytl_admin_session_v1';

const INITIAL_ADMIN_ID = 'Ankit';
const INITIAL_ADMIN_SECRET = 'Ankit@0000';

export interface AdminCredentials {
  username: string;
  password: string;
}

export function loadInquiries(): QuoteInquiry[] {
  try {
    const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } catch {
    return [];
  }
}

function saveInquiries(items: QuoteInquiry[]): void {
  window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(items));
}

export function createInquiry(payload: NewQuotePayload): QuoteInquiry {
  const existing = loadInquiries();
  const now = new Date().toISOString();
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const year = new Date().getFullYear();

  const created: QuoteInquiry = {
    ...payload,
    id: `INQ-${year}-${randomSuffix}`,
    status: 'open',
    adminNotes: '',
    quotedRef: '',
    createdAt: now,
    updatedAt: now,
  };

  saveInquiries([created, ...existing]);
  return created;
}

export function updateInquiry(
  id: string,
  patch: Partial<Pick<QuoteInquiry, 'status' | 'adminNotes' | 'quotedRef'>>
): QuoteInquiry[] {
  const existing = loadInquiries();
  const now = new Date().toISOString();
  const updated = existing.map((item) =>
    item.id === id ? { ...item, ...patch, updatedAt: now } : item
  );
  saveInquiries(updated);
  return updated;
}

export function deleteInquiry(id: string): QuoteInquiry[] {
  const existing = loadInquiries();
  const filtered = existing.filter((item) => item.id !== id);
  saveInquiries(filtered);
  return filtered;
}

export function getStoredAdminCredentials(): AdminCredentials {
  try {
    const raw = window.localStorage.getItem(ADMIN_CREDS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.username === 'string' && typeof parsed.password === 'string') {
        return {
          username: parsed.username,
          password: parsed.password,
        };
      }
    }
  } catch {
    // Fall back to initial credentials
  }
  return {
    username: INITIAL_ADMIN_ID,
    password: INITIAL_ADMIN_SECRET,
  };
}

export function updateAdminCredentials(newUsername: string, newPassword: string): {
  ok: boolean;
  error?: string;
} {
  const trimmedUser = newUsername.trim();
  const trimmedPass = newPassword.trim();
  const current = getStoredAdminCredentials();

  if (trimmedUser.length < 3) {
    return { ok: false, error: 'Admin ID must be at least 3 characters.' };
  }

  const finalPassword = trimmedPass.length > 0 ? trimmedPass : current.password;
  if (finalPassword.length < 4) {
    return { ok: false, error: 'Password must be at least 4 characters.' };
  }

  window.localStorage.setItem(
    ADMIN_CREDS_STORAGE_KEY,
    JSON.stringify({ username: trimmedUser, password: finalPassword })
  );
  return { ok: true };
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const stored = getStoredAdminCredentials();
  return (
    username.trim() === stored.username &&
    password === stored.password
  );
}

export function isAdminSessionActive(): boolean {
  try {
    return window.sessionStorage.getItem(SESSION_STORAGE_KEY) === 'active';
  } catch {
    return false;
  }
}

export function setAdminSessionActive(active: boolean): void {
  try {
    if (active) {
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, 'active');
    } else {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors in restricted iframes
  }
}

function escapeCsvCell(value: string): string {
  const safe = (value ?? '').replace(/"/g, '""');
  return `"${safe}"`;
}

export function exportInquiriesToCsv(inquiries: QuoteInquiry[]): void {
  const headers = [
    'Reference ID',
    'Status',
    'Submitted At',
    'Client Name',
    'Company',
    'Email',
    'Phone / WhatsApp',
    'Requested Service',
    'Shipping Mode',
    'Origin',
    'Destination Port',
    'Units',
    'Client Notes',
    'Quoted Ref / Rate',
    'Admin Notes',
  ];

  const rows = inquiries.map((item) =>
    [
      item.id,
      item.status,
      item.createdAt,
      item.fullName,
      item.company,
      item.email,
      item.phone,
      item.service,
      item.shippingMode,
      item.originLocation,
      item.destinationPort,
      item.vehicleCount,
      item.notes,
      item.quotedRef,
      item.adminNotes,
    ]
      .map(escapeCsvCell)
      .join(',')
  );

  const csvContent = [headers.map(escapeCsvCell).join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `YTL_Quote_Inquiries_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
