import Link from 'next/link';
import Image from 'next/image';
import type { Event } from '@/lib/types';
import { getEventTypeConfig } from './EventTypeBadge';

interface EventCardProps {
  event: Event;
}

function formatPrice(event: Event) {
  if (event.is_free) return '무료';
  if (!event.price_min && !event.price_max) return '가격 정보 없음';
  if (event.price_min === event.price_max) return `${event.price_min?.toLocaleString()}원`;
  return `${event.price_min?.toLocaleString()}원 ~ ${event.price_max?.toLocaleString()}원`;
}

export default function EventCard({ event }: EventCardProps) {
  const badge = getEventTypeConfig(event.event_type);

  return (
    <Link
      href={`/events/${event.id}`}
      className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow group"
    >
      {/* Image */}
      <div className="relative h-48 bg-gray-200">
        {event.thumbnail_url || event.image_url ? (
          <Image
            src={event.thumbnail_url || event.image_url || ''}
            alt={event.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            No Image
          </div>
        )}
        {event.featured_flag && (
          <span className="absolute top-2 left-2 px-2 py-1 bg-yellow-400 text-yellow-900 text-xs font-bold rounded">
            PICK
          </span>
        )}
        <span className={`absolute top-2 right-2 px-2 py-1 text-xs font-medium rounded ${badge.color}`}>
          {badge.label}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
          {event.title}
        </h3>
        {event.subtitle && (
          <p className="text-sm text-gray-500 mb-2 line-clamp-1">{event.subtitle}</p>
        )}
        {event.venue && (
          <p className="text-sm text-gray-600 mb-2">{event.venue.name}</p>
        )}
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">
            {event.start_date} ~ {event.end_date}
          </span>
          <span className="font-medium text-gray-900">{formatPrice(event)}</span>
        </div>

        {/* Tags */}
        {event.mood_tags && event.mood_tags.length > 0 && (
          <div className="flex gap-1 flex-wrap mt-3">
            {event.mood_tags.slice(0, 3).map((tag, i) => (
              <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
