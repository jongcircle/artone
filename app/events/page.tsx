'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import type { Event, EventType } from '@/lib/types';
import EventCard from '@/components/EventCard';
import LoadingSpinner from '@/components/LoadingSpinner';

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
          <LoadingSpinner />
        ) : events.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">등록된 이벤트가 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
