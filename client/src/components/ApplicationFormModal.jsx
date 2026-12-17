import { useEffect, useState } from 'react';
import { X, Loader2, AlertCircle } from 'lucide-react';
import { APPLICATION_STATUSES } from './StatusBadge';

const getTodayDateString = () => new Date().toISOString().slice(0, 10);

const toDateInputValue = (value) => {
  if (!value) return '';
  return String(value).slice(0, 10);
};

const createInitialFormState = (application) => ({
  companyName: application?.companyName || '',
  jobTitle: application?.jobTitle || '',
  status: application?.status || 'Applied',
  appliedDate: application?.appliedDate
    ? toDateInputValue(application.appliedDate)
    : getTodayDateString(),
  interviewDate: toDateInputValue(application?.interviewDate),
  jobUrl: application?.jobUrl || '',
  location: application?.location || '',
  salary: application?.salary || '',
  notes: application?.notes || '',
});

const isValidHttpUrl = (value) => {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

const ApplicationFormModal = ({
  isOpen,
  initialData,
  submitting,
  serverError,
  onClose,
  onSubmit,
}) => {
  const isEditing = Boolean(initialData?._id);
  const [formData, setFormData] = useState(() =>
    createInitialFormState(initialData)
  );
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setFormData(createInitialFormState(initialData));
      setFieldErrors({});
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.companyName.trim()) {
      errors.companyName = 'Company name is required.';
    }
    if (!formData.jobTitle.trim()) {
      errors.jobTitle = 'Job title is required.';
    }
    if (!APPLICATION_STATUSES.includes(formData.status)) {
      errors.status = 'Please select a valid status.';
    }
    if (!formData.appliedDate) {
      errors.appliedDate = 'Applied date is required.';
    }
    if (formData.jobUrl.trim() && !isValidHttpUrl(formData.jobUrl.trim())) {
      errors.jobUrl = 'Job URL must start with http:// or https://';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    onSubmit({
      companyName: formData.companyName.trim(),
      jobTitle: formData.jobTitle.trim(),
      status: formData.status,
      appliedDate: formData.appliedDate,
      interviewDate: formData.interviewDate || null,
      jobUrl: formData.jobUrl.trim(),
      location: formData.location.trim(),
      salary: formData.salary.trim(),
      notes: formData.notes.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-modal-title"
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <div>
            <h2
              id="application-modal-title"
              className="text-lg font-semibold text-slate-900"
            >
              {isEditing ? 'Edit Job Application' : 'Add New Job Application'}
            </h2>
            <p className="text-xs text-slate-500">
              Fields marked with * are required.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close modal"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 p-6" noValidate>
          {serverError && (
            <div className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{serverError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Company Name */}
            <div>
              <label
                htmlFor="companyName"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Company Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="e.g., Frigga Cloud Labs"
                className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                  fieldErrors.companyName
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
              />
              {fieldErrors.companyName && (
                <p className="mt-1 text-xs text-rose-600">
                  {fieldErrors.companyName}
                </p>
              )}
            </div>

            {/* Job Title */}
            <div>
              <label
                htmlFor="jobTitle"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Job Title <span className="text-rose-500">*</span>
              </label>
              <input
                id="jobTitle"
                name="jobTitle"
                type="text"
                value={formData.jobTitle}
                onChange={handleChange}
                placeholder="e.g., Software Developer Intern"
                className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                  fieldErrors.jobTitle
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
              />
              {fieldErrors.jobTitle && (
                <p className="mt-1 text-xs text-rose-600">
                  {fieldErrors.jobTitle}
                </p>
              )}
            </div>

            {/* Status */}
            <div>
              <label
                htmlFor="status"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Status <span className="text-rose-500">*</span>
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                {APPLICATION_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              {fieldErrors.status && (
                <p className="mt-1 text-xs text-rose-600">
                  {fieldErrors.status}
                </p>
              )}
            </div>

            {/* Applied Date */}
            <div>
              <label
                htmlFor="appliedDate"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Applied Date <span className="text-rose-500">*</span>
              </label>
              <input
                id="appliedDate"
                name="appliedDate"
                type="date"
                value={formData.appliedDate}
                onChange={handleChange}
                className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                  fieldErrors.appliedDate
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
              />
              {fieldErrors.appliedDate && (
                <p className="mt-1 text-xs text-rose-600">
                  {fieldErrors.appliedDate}
                </p>
              )}
            </div>

            {/* Interview Date */}
            <div>
              <label
                htmlFor="interviewDate"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Interview Date{' '}
                <span className="text-xs font-normal text-slate-400">
                  (Optional)
                </span>
              </label>
              <input
                id="interviewDate"
                name="interviewDate"
                type="date"
                value={formData.interviewDate}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            {/* Location */}
            <div>
              <label
                htmlFor="location"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Location{' '}
                <span className="text-xs font-normal text-slate-400">
                  (Optional)
                </span>
              </label>
              <input
                id="location"
                name="location"
                type="text"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g., Remote / Bengaluru"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            {/* Salary */}
            <div>
              <label
                htmlFor="salary"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Salary / Stipend{' '}
                <span className="text-xs font-normal text-slate-400">
                  (Optional)
                </span>
              </label>
              <input
                id="salary"
                name="salary"
                type="text"
                value={formData.salary}
                onChange={handleChange}
                placeholder="e.g., ₹25,000/mo or $35/hr"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            {/* Job URL */}
            <div>
              <label
                htmlFor="jobUrl"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Job URL{' '}
                <span className="text-xs font-normal text-slate-400">
                  (Optional)
                </span>
              </label>
              <input
                id="jobUrl"
                name="jobUrl"
                type="url"
                value={formData.jobUrl}
                onChange={handleChange}
                placeholder="https://company.com/careers/role"
                className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                  fieldErrors.jobUrl
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
              />
              {fieldErrors.jobUrl && (
                <p className="mt-1 text-xs text-rose-600">
                  {fieldErrors.jobUrl}
                </p>
              )}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label
              htmlFor="notes"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Notes{' '}
              <span className="text-xs font-normal text-slate-400">
                (Optional)
              </span>
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              value={formData.notes}
              onChange={handleChange}
              placeholder="Recruiter contact, interview prep topics, referral info..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Footer Buttons */}
          <div className="flex flex-col-reverse gap-2 border-t border-slate-200 pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {submitting
                ? 'Saving...'
                : isEditing
                  ? 'Save Changes'
                  : 'Add Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplicationFormModal;
