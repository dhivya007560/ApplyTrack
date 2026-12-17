import { Briefcase, Plus, RotateCcw } from 'lucide-react';
import ApplicationCard from './ApplicationCard';

const ApplicationList = ({
  applications,
  loading,
  hasActiveFilters,
  onClearFilters,
  onAddClick,
  onEdit,
  onDelete,
}) => {
  if (loading) {
    return (
      <section aria-label="Loading job applications">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-56 animate-pulse rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex justify-between">
                <div className="space-y-2">
                  <div className="h-3 w-24 rounded bg-slate-200" />
                  <div className="h-5 w-44 rounded bg-slate-200" />
                </div>
                <div className="h-6 w-20 rounded-full bg-slate-200" />
              </div>
              <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-4">
                <div className="h-3 w-full rounded bg-slate-100" />
                <div className="h-3 w-3/4 rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (applications.length === 0) {
    return (
      <section
        aria-label="No applications found"
        className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
          <Briefcase className="h-6 w-6" />
        </div>

        <h2 className="mt-4 text-base font-semibold text-slate-900">
          {hasActiveFilters
            ? 'No matching applications found'
            : 'No job applications yet'}
        </h2>
        <p className="mt-1 max-w-md text-sm text-slate-500">
          {hasActiveFilters
            ? 'Try adjusting your search query or clearing the selected status filter.'
            : 'Start tracking your internship and full-time applications in one organized dashboard.'}
        </p>

        <div className="mt-5">
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={onClearFilters}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              Clear Filters
            </button>
          ) : (
            <button
              type="button"
              onClick={onAddClick}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              Add Your First Application
            </button>
          )}
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Job applications list">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm text-slate-600">
          Showing{' '}
          <span className="font-semibold text-slate-900">
            {applications.length}
          </span>{' '}
          {applications.length === 1 ? 'application' : 'applications'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {applications.map((application) => (
          <ApplicationCard
            key={application._id}
            application={application}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  );
};

export default ApplicationList;
