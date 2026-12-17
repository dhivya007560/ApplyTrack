export const APPLICATION_STATUSES = [
  'Applied',
  'Shortlisted',
  'Interview',
  'Rejected',
];

const STATUS_STYLE_MAP = {
  Applied: {
    badge: 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20',
    dot: 'bg-blue-500',
  },
  Shortlisted: {
    badge: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20',
    dot: 'bg-amber-500',
  },
  Interview: {
    badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20',
    dot: 'bg-emerald-500',
  },
  Rejected: {
    badge: 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20',
    dot: 'bg-rose-500',
  },
};

const StatusBadge = ({ status }) => {
  const style = STATUS_STYLE_MAP[status] || {
    badge: 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-500/20',
    dot: 'bg-slate-500',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${style.badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {status}
    </span>
  );
};

export default StatusBadge;
