import {
  Building2,
  Calendar,
  CalendarClock,
  ExternalLink,
  MapPin,
  Banknote,
  Pencil,
  Trash2,
  StickyNote,
} from 'lucide-react';
import StatusBadge from './StatusBadge';

const formatDisplayDate = (dateValue) => {
  if (!dateValue) return null;
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return null;

  // Format in UTC so YYYY-MM-DD dates never shift by 1 day across timezones
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
};

const ApplicationCard = ({ application, onEdit, onDelete }) => {
  const appliedFormatted = formatDisplayDate(application.appliedDate);
  const interviewFormatted = formatDisplayDate(application.interviewDate);

  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300 hover:shadow-md">
      <div>
        {/* Header: Company + Job Title + Status */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-medium text-indigo-600">
              <Building2 className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{application.companyName}</span>
            </div>
            <h3 className="mt-1 line-clamp-2 text-base font-semibold text-slate-900">
              {application.jobTitle}
            </h3>
          </div>
          <div className="shrink-0">
            <StatusBadge status={application.status} />
          </div>
        </div>

        {/* Dates */}
        <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              Applied
            </span>
            <span className="font-medium text-slate-800">
              {appliedFormatted || '—'}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <CalendarClock className="h-3.5 w-3.5 text-slate-400" />
              Interview
            </span>
            <span
              className={
                interviewFormatted
                  ? 'font-medium text-emerald-700'
                  : 'text-slate-400'
              }
            >
              {interviewFormatted || 'Not scheduled'}
            </span>
          </div>
        </div>

        {/* Optional Metadata: Location, Salary, Job URL */}
        {(application.location || application.salary || application.jobUrl) && (
          <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
            {application.location && (
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1">
                <MapPin className="h-3 w-3 text-slate-500" />
                {application.location}
              </span>
            )}
            {application.salary && (
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1">
                <Banknote className="h-3 w-3 text-slate-500" />
                {application.salary}
              </span>
            )}
            {application.jobUrl && (
              <a
                href={application.jobUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2 py-1 font-medium text-indigo-700 transition hover:bg-indigo-100"
              >
                <ExternalLink className="h-3 w-3" />
                Job Post
              </a>
            )}
          </div>
        )}

        {/* Optional Notes */}
        {application.notes && (
          <div className="mt-3 rounded-lg bg-slate-50 p-2.5 text-xs text-slate-600">
            <div className="mb-1 flex items-center gap-1 font-medium text-slate-700">
              <StickyNote className="h-3 w-3 text-slate-400" />
              Notes
            </div>
            <p className="line-clamp-3 whitespace-pre-line leading-relaxed">
              {application.notes}
            </p>
          </div>
        )}
      </div>

      {/* Card Footer Actions */}
      <div className="mt-4 flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
        <button
          type="button"
          onClick={() => onEdit(application)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 hover:text-slate-900"
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(application)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 transition hover:bg-rose-100"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Delete
        </button>
      </div>
    </article>
  );
};

export default ApplicationCard;
