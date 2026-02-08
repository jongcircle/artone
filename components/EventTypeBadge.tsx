import type { EventType } from '@/lib/types';

const EVENT_TYPE_CONFIG: Record<EventType, { label: string; color: string }> = {
  exhibition: { label: '전시', color: 'bg-pink-100 text-pink-800' },
  classic_concert: { label: '클래식', color: 'bg-indigo-100 text-indigo-800' },
  opera: { label: '오페라', color: 'bg-purple-100 text-purple-800' },
  musical: { label: '뮤지컬', color: 'bg-yellow-100 text-yellow-800' },
  theater: { label: '연극', color: 'bg-green-100 text-green-800' },
  other: { label: '기타', color: 'bg-gray-100 text-gray-800' },
};

export function getEventTypeLabel(type: EventType): string {
  return EVENT_TYPE_CONFIG[type].label;
}

export function getEventTypeConfig(type: EventType) {
  return EVENT_TYPE_CONFIG[type];
}

export default function EventTypeBadge({ type }: { type: EventType }) {
  const { label, color } = EVENT_TYPE_CONFIG[type];
  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${color}`}>
      {label}
    </span>
  );
}
