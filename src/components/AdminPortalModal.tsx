import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Download,
  Lock,
  LogOut,
  Mail,
  Search,
  Settings,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { TranslationContent } from '../data/translations';
import {
  deleteInquiry,
  exportInquiriesToCsv,
  getStoredAdminCredentials,
  InquiryStatus,
  isAdminSessionActive,
  QuoteInquiry,
  setAdminSessionActive,
  updateAdminCredentials,
  updateInquiry,
  verifyAdminCredentials,
} from '../utils/inquiryStore';
import { YTLogo } from './YTLogo';

interface AdminPortalModalProps {
  open: boolean;
  t: TranslationContent['admin'];
  inquiries: QuoteInquiry[];
  onInquiriesChange: (items: QuoteInquiry[]) => void;
  onClose: () => void;
}

type StatusFilter = 'all' | InquiryStatus;

export function AdminPortalModal({
  open,
  t,
  inquiries,
  onInquiriesChange,
  onClose,
}: AdminPortalModalProps) {
  const [authenticated, setAuthenticated] = useState<boolean>(() =>
    isAdminSessionActive()
  );
  const [username, setUsername] = useState('');
  const [passcode, setPasscode] = useState('');
  const [loginError, setLoginError] = useState('');

  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [draftEdits, setDraftEdits] = useState<
    Record<string, { adminNotes: string; quotedRef: string }>
  >({});
  const [savedNoticeId, setSavedNoticeId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [showSettings, setShowSettings] = useState(false);
  const [newUsername, setNewUsername] = useState(
    () => getStoredAdminCredentials().username
  );
  const [newPasscode, setNewPasscode] = useState('');
  const [credentialsFeedback, setCredentialsFeedback] = useState('');
  const [credentialsError, setCredentialsError] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const stats = useMemo(() => {
    return {
      total: inquiries.length,
      open: inquiries.filter((i) => i.status === 'open').length,
      inProgress: inquiries.filter((i) => i.status === 'in_progress').length,
      closed: inquiries.filter((i) => i.status === 'closed').length,
    };
  }, [inquiries]);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return inquiries.filter((item) => {
      const matchesStatus =
        statusFilter === 'all' || item.status === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.fullName.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.destinationPort.toLowerCase().includes(q) ||
        item.service.toLowerCase().includes(q)
      );
    });
  }, [inquiries, statusFilter, searchQuery]);

  if (!open) return null;

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (verifyAdminCredentials(username, passcode)) {
      setAuthenticated(true);
      setAdminSessionActive(true);
      setNewUsername(getStoredAdminCredentials().username);
      setLoginError('');
      setPasscode('');
    } else {
      setLoginError(t.loginError);
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setAdminSessionActive(false);
    setShowSettings(false);
    setUsername('');
    setPasscode('');
  };

  const getDraft = (item: QuoteInquiry) => {
    return (
      draftEdits[item.id] ?? {
        adminNotes: item.adminNotes,
        quotedRef: item.quotedRef,
      }
    );
  };

  const updateDraftField = (
    item: QuoteInquiry,
    field: 'adminNotes' | 'quotedRef',
    value: string
  ) => {
    const current = getDraft(item);
    setDraftEdits((prev) => ({
      ...prev,
      [item.id]: {
        ...current,
        [field]: value,
      },
    }));
  };

  const handleSaveNotes = (item: QuoteInquiry) => {
    const draft = getDraft(item);
    const updated = updateInquiry(item.id, {
      adminNotes: draft.adminNotes,
      quotedRef: draft.quotedRef,
    });
    onInquiriesChange(updated);
    setSavedNoticeId(item.id);
    window.setTimeout(() => {
      setSavedNoticeId((curr) => (curr === item.id ? null : curr));
    }, 2000);
  };

  const handleStatusChange = (id: string, status: InquiryStatus) => {
    const updated = updateInquiry(id, { status });
    onInquiriesChange(updated);
  };

  const handleDelete = (id: string) => {
    const updated = deleteInquiry(id);
    onInquiriesChange(updated);
    setConfirmDeleteId(null);
  };

  const handleUpdateCredentials = (e: FormEvent) => {
    e.preventDefault();
    const res = updateAdminCredentials(newUsername, newPasscode);
    if (!res.ok) {
      setCredentialsError(res.error || 'Unable to update credentials.');
      setCredentialsFeedback('');
      return;
    }
    setCredentialsError('');
    setCredentialsFeedback(t.settingsPanel.passcodeUpdated);
    setNewPasscode('');
    window.setTimeout(() => setCredentialsFeedback(''), 3000);
  };

  const renderStatusBadge = (status: InquiryStatus) => {
    if (status === 'closed') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
          <CheckCircle2 className="w-3.5 h-3.5 text-slate-500" />
          <span>{t.statusLabels.closed}</span>
        </span>
      );
    }
    if (status === 'in_progress') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800">
          <Clock className="w-3.5 h-3.5 text-amber-700" />
          <span>{t.statusLabels.in_progress}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800">
        <XCircle className="w-3.5 h-3.5 text-sky-700" />
        <span>{t.statusLabels.open}</span>
      </span>
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-portal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl max-h-[92vh] bg-slate-50 border border-slate-200 rounded-xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-white border-b border-slate-200 px-5 sm:px-7 py-4 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <YTLogo variant="mark" className="h-9 w-auto shrink-0" />
            <div className="min-w-0">
              <h2
                id="admin-portal-title"
                className="text-base sm:text-lg font-bold text-[#0A1A35] truncate"
              >
                {authenticated ? t.dashboardTitle : t.loginTitle}
              </h2>
              <p className="text-xs text-slate-500 truncate">
                {authenticated ? t.dashboardSubtitle : t.loginSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {authenticated && (
              <>
                <button
                  type="button"
                  onClick={() => exportInquiriesToCsv(inquiries)}
                  disabled={inquiries.length === 0}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Download className="w-3.5 h-3.5" />
                  {t.exportCsvBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSettings((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.settingsBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.logoutBtn}</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeBtn}
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          {!authenticated ? (
            <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5 my-6">
              <div className="flex items-center gap-2.5 text-[#0A1A35]">
                <Lock className="w-5 h-5 text-sky-700" />
                <h3 className="text-lg font-bold">{t.loginTitle}</h3>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label
                    htmlFor="admin-username"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {t.usernameLabel}
                  </label>
                  <input
                    id="admin-username"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={t.usernamePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-passcode"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {t.passcodeLabel}
                  </label>
                  <input
                    id="admin-passcode"
                    type="password"
                    autoComplete="current-password"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder={t.passcodePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-700"
                  />
                </div>

                {loginError && (
                  <p className="text-xs text-red-700 font-medium">{loginError}</p>
                )}

                <button
                  type="submit"
                  className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#0A1A35] hover:bg-sky-800 rounded-lg transition-colors cursor-pointer"
                >
                  {t.loginBtn}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Admin ID & Password Settings Drawer */}
              {showSettings && (
                <form
                  onSubmit={handleUpdateCredentials}
                  className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
                >
                  <div className="text-sm font-bold text-[#0A1A35]">
                    {t.settingsPanel.title}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="new-admin-id"
                        className="block text-xs font-semibold text-slate-600 mb-1"
                      >
                        {t.settingsPanel.newUsernameLabel}
                      </label>
                      <input
                        id="new-admin-id"
                        type="text"
                        minLength={3}
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-sky-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="new-passcode"
                        className="block text-xs font-semibold text-slate-600 mb-1"
                      >
                        {t.settingsPanel.newPasscodeLabel}
                      </label>
                      <input
                        id="new-passcode"
                        type="password"
                        value={newPasscode}
                        onChange={(e) => setNewPasscode(e.target.value)}
                        placeholder={t.settingsPanel.newPasscodePlaceholder}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-sky-700"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      {credentialsError && (
                        <p className="text-xs text-red-700 font-medium">
                          {credentialsError}
                        </p>
                      )}
                      {credentialsFeedback && (
                        <p className="text-xs text-sky-700 font-medium">
                          {credentialsFeedback}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#0A1A35] hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {t.settingsPanel.updatePasscodeBtn}
                    </button>
                  </div>
                </form>
              )}

              {/* 4-Column Summary Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-slate-200 overflow-hidden">
                <div className="p-4 sm:p-5">
                  <div className="text-xs text-slate-500">{t.stats.total}</div>
                  <div className="text-2xl font-bold text-[#0A1A35] font-mono tabular-nums mt-1">
                    {stats.total}
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <div className="text-xs text-slate-500">{t.stats.open}</div>
                  <div className="text-2xl font-bold text-sky-700 font-mono tabular-nums mt-1">
                    {stats.open}
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <div className="text-xs text-slate-500">{t.stats.inProgress}</div>
                  <div className="text-2xl font-bold text-amber-700 font-mono tabular-nums mt-1">
                    {stats.inProgress}
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <div className="text-xs text-slate-500">{t.stats.closed}</div>
                  <div className="text-2xl font-bold text-slate-600 font-mono tabular-nums mt-1">
                    {stats.closed}
                  </div>
                </div>
              </div>

              {/* Filter & Search Bar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start">
                  {(['all', 'open', 'in_progress', 'closed'] as StatusFilter[]).map(
                    (tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setStatusFilter(tab)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          statusFilter === tab
                            ? 'bg-white text-[#0A1A35] shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {t.filterTabs[tab]}
                      </button>
                    )
                  )}
                </div>

                <div className="relative w-full md:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full pl-9 pr-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-700"
                  />
                </div>
              </div>

              {/* Inquiry Records List */}
              {filteredInquiries.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-sm text-slate-500">
                  {t.emptyState}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredInquiries.map((item) => {
                    const draft = getDraft(item);
                    const isDeleting = confirmDeleteId === item.id;
                    const emailReplyHref = `mailto:${item.email}?subject=${encodeURIComponent(
                      `Re: [${item.id}] Quote Inquiry — Yokohama Trading & Logistics`
                    )}`;

                    return (
                      <article
                        key={item.id}
                        className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="font-mono text-sm font-bold text-[#0A1A35] tabular-nums">
                              {item.id}
                            </span>
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                            {renderStatusBadge(item.status)}
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                            <span className="text-xs text-slate-500 font-mono tabular-nums">
                              {t.detailLabels.submittedAt}:{' '}
                              {new Date(item.createdAt).toLocaleString()}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {item.status !== 'in_progress' && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleStatusChange(item.id, 'in_progress')
                                }
                                className="px-3 py-1.5 text-xs font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                              >
                                {t.actions.markInProgress}
                              </button>
                            )}

                            {item.status !== 'closed' ? (
                              <button
                                type="button"
                                onClick={() => handleStatusChange(item.id, 'closed')}
                                className="px-3 py-1.5 text-xs font-semibold text-white bg-[#0A1A35] hover:bg-sky-800 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                              >
                                {t.actions.closeInquiry}
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleStatusChange(item.id, 'open')}
                                className="px-3 py-1.5 text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                              >
                                {t.actions.reopenInquiry}
                              </button>
                            )}

                            <a
                              href={emailReplyHref}
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap"
                            >
                              <Mail className="w-3.5 h-3.5" />
                              {t.actions.replyEmail}
                            </a>

                            {isDeleting ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleDelete(item.id)}
                                  className="px-3 py-1.5 text-xs font-semibold text-white bg-red-700 hover:bg-red-800 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                                >
                                  {t.actions.confirmDelete}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                                >
                                  {t.actions.cancelDelete}
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(item.id)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-red-700 border border-red-200 hover:bg-red-50 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                {t.actions.deleteInquiry}
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
                          <div>
                            <div className="text-xs font-semibold text-slate-500 mb-1">
                              {t.detailLabels.client}
                            </div>
                            <div className="font-bold text-[#0A1A35]">
                              {item.fullName}
                              {item.company ? ` (${item.company})` : ''}
                            </div>
                            <div className="text-xs font-mono text-slate-600 mt-0.5">
                              {item.email}
                            </div>
                            <div className="text-xs font-mono text-slate-600">
                              {item.phone}
                            </div>
                          </div>

                          <div>
                            <div className="text-xs font-semibold text-slate-500 mb-1">
                              {t.detailLabels.route}
                            </div>
                            <div className="font-semibold text-slate-900">
                              {item.originLocation} → {item.destinationPort}
                            </div>
                            <div className="text-xs text-slate-600 mt-0.5">
                              {item.shippingMode} · {t.detailLabels.units}:{' '}
                              <span className="font-mono font-semibold tabular-nums">
                                {item.vehicleCount}
                              </span>
                            </div>
                          </div>

                          <div>
                            <div className="text-xs font-semibold text-slate-500 mb-1">
                              {t.detailLabels.service}
                            </div>
                            <div className="font-semibold text-slate-900">
                              {item.service}
                            </div>
                            {item.notes && (
                              <div className="text-xs text-slate-600 mt-1">
                                <span className="font-semibold">
                                  {t.detailLabels.notes}:{' '}
                                </span>
                                {item.notes}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Admin Handling Notes & Quote Reference */}
                        <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                          <div className="md:col-span-4">
                            <label className="block text-xs font-semibold text-slate-600 mb-1">
                              {t.detailLabels.quoteRef}
                            </label>
                            <input
                              type="text"
                              value={draft.quotedRef}
                              onChange={(e) =>
                                updateDraftField(item, 'quotedRef', e.target.value)
                              }
                              placeholder="e.g. $1,450 RORO / BK-8821"
                              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-sky-700"
                            />
                          </div>

                          <div className="md:col-span-6">
                            <label className="block text-xs font-semibold text-slate-600 mb-1">
                              {t.detailLabels.adminNotes}
                            </label>
                            <input
                              type="text"
                              value={draft.adminNotes}
                              onChange={(e) =>
                                updateDraftField(item, 'adminNotes', e.target.value)
                              }
                              placeholder="Internal follow-up notes, vessel ETD, inspection status..."
                              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-sky-700"
                            />
                          </div>

                          <div className="md:col-span-2">
                            <button
                              type="button"
                              onClick={() => handleSaveNotes(item)}
                              className="w-full px-3 py-2 text-xs font-semibold text-[#0A1A35] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                            >
                              {savedNoticeId === item.id
                                ? t.actions.savedNotes
                                : t.actions.saveNotes}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
