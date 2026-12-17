import { useCallback, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, RefreshCw, X } from 'lucide-react';
import Navbar from './components/Navbar';
import StatsDashboard from './components/StatsDashboard';
import SearchFilterBar from './components/SearchFilterBar';
import ApplicationList from './components/ApplicationList';
import ApplicationFormModal from './components/ApplicationFormModal';
import ConfirmDeleteModal from './components/ConfirmDeleteModal';
import {
  fetchApplications,
  fetchApplicationStats,
  createApplication,
  updateApplication,
  deleteApplication,
  getApiErrorMessage,
} from './services/api';

const INITIAL_STATS = {
  total: 0,
  Applied: 0,
  Shortlisted: 0,
  Interview: 0,
  Rejected: 0,
};

function App() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(INITIAL_STATS);
  const [loadingApps, setLoadingApps] = useState(true);
  const [loadingStats, setLoadingStats] = useState(true);

  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Add/Edit Modal State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingApp, setEditingApp] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formServerError, setFormServerError] = useState('');

  // Delete Modal State
  const [deletingApp, setDeletingApp] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Debounce search input by 300ms so we don't call the API on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Auto-dismiss success banner after 4 seconds
  useEffect(() => {
    if (!successMessage) return undefined;
    const timer = setTimeout(() => setSuccessMessage(''), 4000);
    return () => clearTimeout(timer);
  }, [successMessage]);

  const loadStats = useCallback(async () => {
    setLoadingStats(true);
    try {
      const data = await fetchApplicationStats();
      setStats(data);
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error));
    } finally {
      setLoadingStats(false);
    }
  }, []);

  const loadApplications = useCallback(async () => {
    setLoadingApps(true);
    setErrorMessage('');
    try {
      const data = await fetchApplications({
        search: debouncedSearch,
        status: statusFilter,
      });
      setApplications(data);
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error));
    } finally {
      setLoadingApps(false);
    }
  }, [debouncedSearch, statusFilter]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const refreshAll = async () => {
    await Promise.all([loadApplications(), loadStats()]);
  };

  const handleOpenAddModal = () => {
    setEditingApp(null);
    setFormServerError('');
    setIsFormOpen(true);
  };

  const handleOpenEditModal = (application) => {
    setEditingApp(application);
    setFormServerError('');
    setIsFormOpen(true);
  };

  const handleCloseFormModal = () => {
    if (submitting) return;
    setIsFormOpen(false);
    setEditingApp(null);
    setFormServerError('');
  };

  const handleFormSubmit = async (payload) => {
    setSubmitting(true);
    setFormServerError('');

    try {
      if (editingApp?._id) {
        const res = await updateApplication(editingApp._id, payload);
        setSuccessMessage(res.message || 'Application updated successfully.');
      } else {
        const res = await createApplication(payload);
        setSuccessMessage(res.message || 'Application added successfully.');
      }
      setIsFormOpen(false);
      setEditingApp(null);
      await refreshAll();
    } catch (error) {
      setFormServerError(getApiErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingApp?._id) return;
    setDeleting(true);
    setErrorMessage('');

    try {
      const res = await deleteApplication(deletingApp._id);
      setDeletingApp(null);
      setSuccessMessage(res.message || 'Application deleted successfully.');
      await refreshAll();
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error));
      setDeletingApp(null);
    } finally {
      setDeleting(false);
    }
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setDebouncedSearch('');
    setStatusFilter('All');
  };

  const hasActiveFilters =
    Boolean(debouncedSearch.trim()) || statusFilter !== 'All';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar onAddClick={handleOpenAddModal} />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Success Notification */}
        {successMessage && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>{successMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setSuccessMessage('')}
              aria-label="Dismiss success message"
              className="cursor-pointer rounded p-1 text-emerald-600 hover:bg-emerald-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Error Notification */}
        {errorMessage && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
          >
            <div className="flex items-center gap-2.5">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
              <span>{errorMessage}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={refreshAll}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-rose-300 bg-white px-2.5 py-1 text-xs font-medium text-rose-700 hover:bg-rose-100"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Retry
              </button>
              <button
                type="button"
                onClick={() => setErrorMessage('')}
                aria-label="Dismiss error message"
                className="cursor-pointer rounded p-1 text-rose-600 hover:bg-rose-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Dashboard Statistics */}
        <StatsDashboard
          stats={stats}
          loading={loadingStats}
          activeStatus={statusFilter}
          onSelectStatus={setStatusFilter}
        />

        {/* Search & Filter Controls */}
        <SearchFilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
        />

        {/* Job Applications List */}
        <ApplicationList
          applications={applications}
          loading={loadingApps}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={handleClearFilters}
          onAddClick={handleOpenAddModal}
          onEdit={handleOpenEditModal}
          onDelete={setDeletingApp}
        />
      </main>

      {/* Add / Edit Modal */}
      <ApplicationFormModal
        isOpen={isFormOpen}
        initialData={editingApp}
        submitting={submitting}
        serverError={formServerError}
        onClose={handleCloseFormModal}
        onSubmit={handleFormSubmit}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmDeleteModal
        application={deletingApp}
        deleting={deleting}
        onCancel={() => !deleting && setDeletingApp(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}

export default App;
