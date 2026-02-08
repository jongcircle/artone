import type { EventStatus } from '@/lib/types';

interface StatusBadgeProps {
  status: EventStatus;
}

const STATUS_STYLES: Record<EventStatus, string> = {
  draft: 'bg-gray-100 text-gray-800',
  published: 'bg-green-100 text-green-800',
  archived: 'bg-red-100 text-red-800',
};

const STATUS_LABELS: Record<EventStatus, string> = {
  draft: '초안',
  published: '공개',
  archived: '보관',
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`px-2 py-1 text-xs font-medium rounded-full ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
