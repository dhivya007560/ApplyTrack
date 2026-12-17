import {
  Layers,
  Send,
  BookmarkCheck,
  CalendarClock,
  XCircle,
} from 'lucide-react';

const STAT_CARDS = [
  {
    key: 'total',
    filterValue: 'All',
    label: 'Total Applications',
    icon: Layers,
    iconBox: 'bg-slate-100 text-slate-700',
    accent: 'border-slate-200',
  },
  {
    key: 'Applied',
    filterValue: 'Applied',
    label: 'Applied',
    icon: Send,
    iconBox: 'bg-blue-50 text-blue-600',
    accent: 'border-blue-100',
  },
  {
    key: 'Shortlisted',
    filterValue: 'Shortlisted',
    label: 'Shortlisted',
    icon: BookmarkCheck,
    iconBox: 'bg-amber-50 text-amber-600',
    accent: 'border-amber-100',
  },
  {
    key: 'Interview',
    filterValue: 'Interview',
    label: 'Interviews',
    icon: CalendarClock,
    iconBox: 'bg-emerald-50 text-emerald-600',
    accent: 'border-emerald-100',
  },
  {
    key: 'Rejected',
    filterValue: 'Rejected',
    label: 'Rejected',
    icon: XCircle,
    iconBox: 'bg-rose-50 text-rose-600',
    accent: 'border-rose-100',
  },
];

const StatsDashboard = ({ stats, loading, activeStatus, onSelectStatus }) => {
  return (
    <section aria-label="Application statistics">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {STAT_CARDS.map((card) => {
          const Icon = card.icon;
          const isActive = activeStatus === card.filterValue;
          const value = stats?.[card.key] ?? 0;

          return (
            <button
              key={card.key}
              type="button"
              onClick={() => onSelectStatus(card.filterValue)}
              className={`flex cursor-pointer flex-col justify-between rounded-xl border bg-white p-4 text-left shadow-xs transition hover:-translate-y-0.5 hover:shadow-sm ${
                isActive
                  ? 'border-indigo-500 ring-2 ring-indigo-500/20'
                  : card.accent
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-500 sm:text-sm">
                  {card.label}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${card.iconBox}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-3">
                {loading ? (
                  <div className="h-7 w-12 animate-pulse rounded bg-slate-200" />
                ) : (
                  <p className="text-2xl font-bold tracking-tight text-slate-900">
                    {value}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default StatsDashboard;
