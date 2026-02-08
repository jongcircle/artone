'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { supabase } from '@/lib/supabase';
import type { Event, EventType } from '@/lib/types';

export default function EventDetailPage() {
  const params = useParams();
  const eventId = params.id as string;

  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvent();
  }, [eventId]);

  async function fetchEvent() {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*, venue:venues(*)')
        .eq('id', eventId)
        .eq('status', 'published')
        .single();

      if (error) throw error;
      setEvent(data);
    } catch (error) {
      console.error('Error fetching event:', error);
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

  const getTypeLabel = (type: EventType) => {
    const labels: Record<EventType, string> = {
      exhibition: '전시',
      classic_concert: '클래식 공연',
      opera: '오페라',
      musical: '뮤지컬',
      theater: '연극',
      other: '기타',
    };
    return labels[type];
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-blue-600"></div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">이벤트를 찾을 수 없습니다</h1>
        <Link href="/events" className="text-blue-600 hover:text-blue-800">
          목록으로 돌아가기
        </Link>
      </div>
    );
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
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
              >
                이벤트
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          href="/events"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          ← 목록으로
        </Link>

        {/* Main Image */}
        {(event.image_url || event.thumbnail_url) && (
          <div className="relative h-64 md:h-96 rounded-lg overflow-hidden mb-8 bg-gray-200">
            <Image
              src={event.image_url || event.thumbnail_url || ''}
              alt={event.title}
              fill
              className="object-cover"
            />
            {event.featured_flag && (
              <span className="absolute top-4 left-4 px-3 py-1 bg-yellow-400 text-yellow-900 text-sm font-bold rounded">
                ARTONE PICK
              </span>
            )}
          </div>
        )}

        {/* Event Info */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded mb-2">
                {getTypeLabel(event.event_type)}
              </span>
              {event.category && (
                <span className="inline-block ml-2 px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded">
                  {event.category}
                </span>
              )}
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-gray-900">{formatPrice(event)}</p>
            </div>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">{event.title}</h1>
          {event.subtitle && (
            <p className="text-lg text-gray-600 mb-4">{event.subtitle}</p>
          )}

          {/* Date & Venue */}
          <div className="grid md:grid-cols-2 gap-4 mb-6 py-4 border-y border-gray-100">
            <div>
              <p className="text-sm text-gray-500 mb-1">기간</p>
              <p className="text-gray-900 font-medium">
                {event.start_date} ~ {event.end_date}
              </p>
            </div>
            {event.venue && (
              <div>
                <p className="text-sm text-gray-500 mb-1">장소</p>
                <p className="text-gray-900 font-medium">{event.venue.name}</p>
                {event.venue.address && (
                  <p className="text-sm text-gray-600">{event.venue.address}</p>
                )}
              </div>
            )}
          </div>

          {/* Description */}
          {event.description && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">소개</h2>
              <p className="text-gray-700 whitespace-pre-line">{event.description}</p>
            </div>
          )}

          {/* Tags */}
          {((event.mood_tags && event.mood_tags.length > 0) || (event.tags && event.tags.length > 0)) && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">태그</h2>
              <div className="flex gap-2 flex-wrap">
                {event.mood_tags?.map((tag, i) => (
                  <span key={`mood-${i}`} className="px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full">
                    #{tag}
                  </span>
                ))}
                {event.tags?.map((tag, i) => (
                  <span key={`tag-${i}`} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Booking Button */}
          {event.booking_url && (
            <a
              href={event.booking_url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              예매하기
            </a>
          )}
        </div>

        {/* Gallery */}
        {event.gallery_urls && event.gallery_urls.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">갤러리</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {event.gallery_urls.map((url, i) => (
                <div key={i} className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                  <Image
                    src={url}
                    alt={`${event.title} - ${i + 1}`}
                    fill
                    className="object-cover hover:scale-105 transition-transform"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Venue Info */}
        {event.venue && (
          <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">장소 정보</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="font-medium text-gray-900">{event.venue.name}</p>
                {event.venue.address && (
                  <p className="text-gray-600 mt-1">{event.venue.address}</p>
                )}
                {event.venue.phone && (
                  <p className="text-gray-600 mt-1">전화: {event.venue.phone}</p>
                )}
              </div>
              {event.venue.website && (
                <div>
                  <a
                    href={event.venue.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800"
                  >
                    웹사이트 방문 →
                  </a>
                </div>
              )}
            </div>
            {event.venue.description && (
              <p className="text-gray-600 mt-4">{event.venue.description}</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
