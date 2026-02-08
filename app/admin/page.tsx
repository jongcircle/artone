'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

interface Stats {
  totalEvents: number;
  publishedEvents: number;
  draftEvents: number;
  totalVenues: number;
  exhibitions: number;
  concerts: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalEvents: 0,
    publishedEvents: 0,
    draftEvents: 0,
    totalVenues: 0,
    exhibitions: 0,
    concerts: 0,
  });
  const [loading, setLoading] = useState(true);
  const [recentEvents, setRecentEvents] = useState<any[]>([]);

  useEffect(() => {
    fetchStats();
    fetchRecentEvents();
  }, []);

  async function fetchStats() {
    try {
      // Total events
      const { count: totalEvents } = await supabase
        .from('events')
        .select('*', { count: 'exact', head: true });

      // Published events
      const { count: publishedEvents } = await supabase
        .from('events')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'published');

      // Draft events
      const { count: draftEvents } = await supabase
        .from('events')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'draft');

      // Total venues
      const { count: totalVenues } = await supabase
        .from('venues')
        .select('*', { count: 'exact', head: true });

      // Exhibitions
      const { count: exhibitions } = await supabase
        .from('events')
        .select('*', { count: 'exact', head: true })
        .eq('event_type', 'exhibition');

      // Concerts
      const { count: concerts } = await supabase
        .from('events')
        .select('*', { count: 'exact', head: true })
        .eq('event_type', 'classic_concert');

      setStats({
        totalEvents: totalEvents || 0,
        publishedEvents: publishedEvents || 0,
        draftEvents: draftEvents || 0,
        totalVenues: totalVenues || 0,
        exhibitions: exhibitions || 0,
        concerts: concerts || 0,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  }

  async function fetchRecentEvents() {
    const { data } = await supabase
      .from('events')
      .select('id, title, event_type, status, created_at')
      .order('created_at', { ascending: false })
      .limit(5);

    if (data) setRecentEvents(data);
  }

  const statCards = [
    { label: '전체 이벤트', value: stats.totalEvents, color: 'bg-blue-500', href: '/admin/events' },
    { label: '공개 이벤트', value: stats.publishedEvents, color: 'bg-green-500', href: '/admin/events?status=published' },
    { label: '초안', value: stats.draftEvents, color: 'bg-yellow-500', href: '/admin/events?status=draft' },
    { label: '장소', value: stats.totalVenues, color: 'bg-purple-500', href: '/admin/venues' },
    { label: '전시', value: stats.exhibitions, color: 'bg-pink-500', href: '/admin/events?type=exhibition' },
    { label: '클래식 공연', value: stats.concerts, color: 'bg-indigo-500', href: '/admin/events?type=classic_concert' },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mt-2 text-gray-600">ARTONE 관리자 콘솔에 오신 것을 환영합니다.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-white rounded-lg shadow p-4 hover:shadow-md transition-shadow"
          >
            <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center mb-3`}>
              <span className="text-white text-lg font-bold">{stat.value}</span>
            </div>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">빠른 작업</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            href="/admin/events/new"
            className="flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            + 새 이벤트
          </Link>
          <Link
            href="/admin/venues/new"
            className="flex items-center justify-center px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            + 새 장소
          </Link>
          <Link
            href="/admin/events"
            className="flex items-center justify-center px-4 py-3 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 transition-colors"
          >
            이벤트 목록
          </Link>
          <Link
            href="/admin/venues"
            className="flex items-center justify-center px-4 py-3 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 transition-colors"
          >
            장소 목록
          </Link>
        </div>
      </div>

      {/* Recent Events */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">최근 등록된 이벤트</h2>
          <Link href="/admin/events" className="text-blue-600 hover:text-blue-800 text-sm">
            전체 보기 →
          </Link>
        </div>
        {recentEvents.length === 0 ? (
          <p className="text-gray-500 text-center py-4">등록된 이벤트가 없습니다.</p>
        ) : (
          <div className="divide-y divide-gray-200">
            {recentEvents.map((event) => (
              <Link
                key={event.id}
                href={`/admin/events/${event.id}`}
                className="flex items-center justify-between py-3 hover:bg-gray-50 px-2 rounded"
              >
                <div>
                  <p className="font-medium text-gray-900">{event.title}</p>
                  <p className="text-sm text-gray-500">
                    {event.event_type === 'exhibition' ? '전시' : '클래식 공연'}
                  </p>
                </div>
                <span
                  className={`px-2 py-1 text-xs rounded-full ${
                    event.status === 'published'
                      ? 'bg-green-100 text-green-800'
                      : event.status === 'draft'
                      ? 'bg-gray-100 text-gray-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {event.status === 'published' ? '공개' : event.status === 'draft' ? '초안' : '보관'}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
