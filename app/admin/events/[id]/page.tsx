'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import type { EventType, EventStatus, Venue, Event } from '@/lib/types';

export default function EditEventPage() {
  const router = useRouter();
  const params = useParams();
  const eventId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [uploading, setUploading] = useState(false);

  const [formData, setFormData] = useState({
    venue_id: '',
    title: '',
    subtitle: '',
    description: '',
    event_type: 'exhibition' as EventType,
    category: '',
    mood_tags: [] as string[],
    tags: [] as string[],
    image_url: '',
    thumbnail_url: '',
    gallery_urls: [] as string[],
    price_min: '',
    price_max: '',
    is_free: false,
    booking_url: '',
    featured_flag: false,
    curated_score: '0',
    status: 'draft' as EventStatus,
    start_date: '',
    end_date: '',
  });

  const [tagInput, setTagInput] = useState('');
  const [moodTagInput, setMoodTagInput] = useState('');

  useEffect(() => {
    fetchVenues();
    fetchEvent();
  }, [eventId]);

  async function fetchVenues() {
    const { data } = await supabase
      .from('venues')
      .select('*')
      .order('name');
    if (data) setVenues(data);
  }

  async function fetchEvent() {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('id', eventId)
        .single();

      if (error) throw error;

      if (data) {
        setFormData({
          venue_id: data.venue_id || '',
          title: data.title,
          subtitle: data.subtitle || '',
          description: data.description || '',
          event_type: data.event_type,
          category: data.category || '',
          mood_tags: data.mood_tags || [],
          tags: data.tags || [],
          image_url: data.image_url || '',
          thumbnail_url: data.thumbnail_url || '',
          gallery_urls: data.gallery_urls || [],
          price_min: data.price_min?.toString() || '',
          price_max: data.price_max?.toString() || '',
          is_free: data.is_free,
          booking_url: data.booking_url || '',
          featured_flag: data.featured_flag,
          curated_score: data.curated_score.toString(),
          status: data.status,
          start_date: data.start_date,
          end_date: data.end_date,
        });
      }
    } catch (error) {
      console.error('Error fetching event:', error);
      alert('이벤트를 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  function addTag(tag: string, field: 'tags' | 'mood_tags') {
    if (!tag.trim()) return;
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], tag.trim()],
    }));
    if (field === 'tags') setTagInput('');
    else setMoodTagInput('');
  }

  function removeTag(index: number, field: 'tags' | 'mood_tags') {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  }

  async function uploadImage(file: File, bucket: string = 'event-images'): Promise<string | null> {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from(bucket)
        .getPublicUrl(filePath);

      return data.publicUrl;
    } catch (error) {
      console.error('Error uploading image:', error);
      return null;
    }
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>, field: 'image_url' | 'thumbnail_url') {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const url = await uploadImage(file);
    if (url) {
      setFormData(prev => ({ ...prev, [field]: url }));
    } else {
      alert('이미지 업로드에 실패했습니다.');
    }
    setUploading(false);
  }

  async function handleGalleryUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    const urls: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const url = await uploadImage(files[i]);
      if (url) urls.push(url);
    }

    if (urls.length > 0) {
      setFormData(prev => ({ ...prev, gallery_urls: [...prev.gallery_urls, ...urls] }));
    }
    setUploading(false);
  }

  function removeGalleryImage(index: number) {
    setFormData(prev => ({
      ...prev,
      gallery_urls: prev.gallery_urls.filter((_, i) => i !== index),
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    try {
      const eventData = {
        venue_id: formData.venue_id || null,
        title: formData.title,
        subtitle: formData.subtitle || null,
        description: formData.description || null,
        event_type: formData.event_type,
        category: formData.category || null,
        mood_tags: formData.mood_tags,
        tags: formData.tags,
        image_url: formData.image_url || null,
        thumbnail_url: formData.thumbnail_url || null,
        gallery_urls: formData.gallery_urls,
        price_min: formData.price_min ? parseInt(formData.price_min) : null,
        price_max: formData.price_max ? parseInt(formData.price_max) : null,
        is_free: formData.is_free,
        booking_url: formData.booking_url || null,
        featured_flag: formData.featured_flag,
        curated_score: parseInt(formData.curated_score),
        status: formData.status,
        start_date: formData.start_date,
        end_date: formData.end_date,
      };

      const { error } = await supabase
        .from('events')
        .update(eventData)
        .eq('id', eventId);

      if (error) throw error;

      alert('이벤트가 수정되었습니다.');
      router.push('/admin/events');
    } catch (error) {
      console.error('Error updating event:', error);
      alert('이벤트 수정에 실패했습니다.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!confirm('정말로 이 이벤트를 삭제하시겠습니까?')) return;

    try {
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', eventId);

      if (error) throw error;

      alert('이벤트가 삭제되었습니다.');
      router.push('/admin/events');
    } catch (error) {
      console.error('Error deleting event:', error);
      alert('이벤트 삭제에 실패했습니다.');
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">이벤트 수정</h1>
        <button
          type="button"
          onClick={handleDelete}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          이벤트 삭제
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="bg-white p-6 rounded-lg shadow space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">기본 정보</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              제목 *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              부제
            </label>
            <input
              type="text"
              name="subtitle"
              value={formData.subtitle}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              설명
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                타입 *
              </label>
              <select
                name="event_type"
                value={formData.event_type}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="exhibition">전시</option>
                <option value="classic_concert">클래식</option>
                <option value="opera">오페라</option>
                <option value="musical">뮤지컬</option>
                <option value="theater">연극</option>
                <option value="other">기타</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                카테고리
              </label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="예: 현대미술, 바로크음악"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              장소
            </label>
            <select
              name="venue_id"
              value={formData.venue_id}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">선택 안함</option>
              {venues.map(venue => (
                <option key={venue.id} value={venue.id}>
                  {venue.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tags */}
        <div className="bg-white p-6 rounded-lg shadow space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">태그</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              무드 태그
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={moodTagInput}
                onChange={(e) => setMoodTagInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag(moodTagInput, 'mood_tags'))}
                placeholder="예: romantic, calm, energetic"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => addTag(moodTagInput, 'mood_tags')}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                추가
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.mood_tags.map((tag, i) => (
                <span key={i} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm flex items-center gap-2">
                  {tag}
                  <button type="button" onClick={() => removeTag(i, 'mood_tags')} className="text-purple-600 hover:text-purple-900">×</button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              일반 태그
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag(tagInput, 'tags'))}
                placeholder="예: family-friendly, date-spot"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => addTag(tagInput, 'tags')}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                추가
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.tags.map((tag, i) => (
                <span key={i} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm flex items-center gap-2">
                  {tag}
                  <button type="button" onClick={() => removeTag(i, 'tags')} className="text-blue-600 hover:text-blue-900">×</button>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="bg-white p-6 rounded-lg shadow space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">이미지</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              메인 이미지
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, 'image_url')}
              disabled={uploading}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {formData.image_url && (
              <img src={formData.image_url} alt="Preview" className="mt-2 h-32 object-cover rounded" />
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              썸네일
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, 'thumbnail_url')}
              disabled={uploading}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {formData.thumbnail_url && (
              <img src={formData.thumbnail_url} alt="Thumbnail" className="mt-2 h-20 object-cover rounded" />
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              갤러리 이미지 (여러 장 선택 가능)
            </label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleGalleryUpload}
              disabled={uploading}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {formData.gallery_urls.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {formData.gallery_urls.map((url, i) => (
                  <div key={i} className="relative">
                    <img src={url} alt={`Gallery ${i + 1}`} className="h-20 w-20 object-cover rounded" />
                    <button
                      type="button"
                      onClick={() => removeGalleryImage(i)}
                      className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs hover:bg-red-600"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-white p-6 rounded-lg shadow space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">가격 정보</h2>

          <div className="flex items-center gap-2 mb-4">
            <input
              type="checkbox"
              name="is_free"
              checked={formData.is_free}
              onChange={handleChange}
              className="rounded"
            />
            <label className="text-sm font-medium text-gray-700">
              무료 이벤트
            </label>
          </div>

          {!formData.is_free && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  최소 가격 (원)
                </label>
                <input
                  type="number"
                  name="price_min"
                  value={formData.price_min}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  최대 가격 (원)
                </label>
                <input
                  type="number"
                  name="price_max"
                  value={formData.price_max}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              예매 링크
            </label>
            <input
              type="url"
              name="booking_url"
              value={formData.booking_url}
              onChange={handleChange}
              placeholder="https://"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Dates */}
        <div className="bg-white p-6 rounded-lg shadow space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">기간</h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                시작일 *
              </label>
              <input
                type="date"
                name="start_date"
                value={formData.start_date}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                종료일 *
              </label>
              <input
                type="date"
                name="end_date"
                value={formData.end_date}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Curation */}
        <div className="bg-white p-6 rounded-lg shadow space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">큐레이션</h2>

          <div className="flex items-center gap-2 mb-4">
            <input
              type="checkbox"
              name="featured_flag"
              checked={formData.featured_flag}
              onChange={handleChange}
              className="rounded"
            />
            <label className="text-sm font-medium text-gray-700">
              추천 이벤트로 표시
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              큐레이션 점수 (0-100)
            </label>
            <input
              type="number"
              name="curated_score"
              value={formData.curated_score}
              onChange={handleChange}
              min="0"
              max="100"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              상태 *
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="draft">초안</option>
              <option value="published">공개</option>
              <option value="archived">보관</option>
            </select>
          </div>
        </div>

        {/* Submit */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={saving || uploading}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
          >
            {saving ? '저장 중...' : '변경사항 저장'}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
          >
            취소
          </button>
        </div>
      </form>
    </div>
  );
}
