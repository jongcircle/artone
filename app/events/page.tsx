'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { supabase } from '@/lib/supabase';
import type { Event, EventType } from '@/lib/types';

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState<EventType | ''>('');

  useEffect(() => {
    fetchEvents();
  }, [typeFilter]);

  async function fetchEvents() {
    setLoading(true);
    try {
      let query = supabase
        .from('events')
        .select('*, venue:venues(*)')
        .eq('status', 'published')
        .order('featured_flag', { ascending: false })
        .order('curated_score', { ascending: false });

      if (typeFilter) {
        query = query.eq('event_type', typeFilter);
      }

      const { data, error } = await query;

      if (error) throw error;
      setEvents(data || []);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  }

  const formatPrice = (event: Event) => {
    if (event.is_free) return '무료';
    if (!event.price_min && !event.price_max) return '가격 정보 없음';
    if (event.price_min === event.price_max) return `${event.price_min?.toLocaleString()}원`;
    return `${event.price_min?.toLocaleString()}원 ~ ${event.price_max?.toLocaleString()}원`;
  };

  const getTypeBadge = (type: EventType) => {
    const config: Record<EventType, { label: string; color: string }> = {
      exhibition: { label: '전시', color: 'bg-pink-100 text-pink-800' },
      classic_concert: { label: '클래식', color: 'bg-indigo-100 text-indigo-800' },
      opera: { label: '오페라', color: 'bg-purple-100 text-purple-800' },
      musical: { label: '뮤지컬', color: 'bg-yellow-100 text-yellow-800' },
      theater: { label: '연극', color: 'bg-green-100 text-green-800' },
      other: { label: '기타', color: 'bg-gray-100 text-gray-800' },
    };
    return config[type];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-bold text-gray-900">
              ARTONE
            </Link>
            <nav className="flex space-x-4">
              <Link
                href="/events"
                className="text-gray-900 font-medium px-3 py-2 rounded-md text-sm"
              >
                이벤트
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Title & Filters */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">이벤트</h1>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setTypeFilter('')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                typeFilter === ''
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              전체
            </button>
            <button
              onClick={() => setTypeFilter('exhibition')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                typeFilter === 'exhibition'
                  ? 'bg-pink-600 text-white'
                  : 'bg-pink-100 text-pink-800 hover:bg-pink-200'
              }`}
            >
              전시
            </button>
            <button
              onClick={() => setTypeFilter('classic_concert')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                typeFilter === 'classic_concert'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-indigo-100 text-indigo-800 hover:bg-indigo-200'
              }`}
            >
              클래식
            </button>
            <button
              onClick={() => setTypeFilter('opera')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                typeFilter === 'opera'
                  ? 'bg-purple-600 text-white'
                  : 'bg-purple-100 text-purple-800 hover:bg-purple-200'
              }`}
            >
              오페라
            </button>
            <button
              onClick={() => setTypeFilter('musical')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                typeFilter === 'musical'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
              }`}
            >
              뮤지컬
            </button>
          </div>
        </div>

        {/* Events Grid */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-blue-600"></div>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">등록된 이벤트가 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => {
              const badge = getTypeBadge(event.event_type);
              return (
                <Link
                  key={event.id}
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
            })}
          </div>
        )}
      </main>
    </div>
  );
}
