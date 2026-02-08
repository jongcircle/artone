-- ============================================
-- ARTONE Database Schema
-- 전시/클래식 큐레이션 앱
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- ENUMS
-- ============================================

CREATE TYPE event_type AS ENUM ('exhibition', 'classic_concert', 'opera', 'musical', 'theater', 'other');
CREATE TYPE event_status AS ENUM ('draft', 'published', 'archived');
CREATE TYPE user_role AS ENUM ('user', 'admin');

-- ============================================
-- USER ROLES TABLE
-- ============================================

CREATE TABLE user_roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    role user_role NOT NULL DEFAULT 'user',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(user_id)
);

-- ============================================
-- VENUES TABLE (공연장/전시장)
-- ============================================

CREATE TABLE venues (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    address TEXT,
    district TEXT, -- 지역구 (예: 강남구, 종로구)
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    description TEXT,
    image_url TEXT,
    website TEXT,
    phone TEXT,
    capacity INTEGER,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_venues_district ON venues(district);

-- ============================================
-- EVENTS TABLE (전시/공연 이벤트)
-- ============================================

CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    venue_id UUID REFERENCES venues(id) ON DELETE SET NULL,

    -- Basic Info
    title TEXT NOT NULL,
    subtitle TEXT,
    description TEXT,
    event_type event_type NOT NULL DEFAULT 'exhibition',
    category TEXT, -- 세부 카테고리 (예: 현대미술, 바로크음악)

    -- Tags & Mood
    mood_tags TEXT[] DEFAULT '{}', -- 예: ['romantic', 'energetic', 'calm']
    tags TEXT[] DEFAULT '{}', -- 예: ['family-friendly', 'date-spot']

    -- Images
    image_url TEXT, -- 메인 이미지
    thumbnail_url TEXT, -- 썸네일
    gallery_urls TEXT[] DEFAULT '{}', -- 추가 이미지들

    -- Pricing
    price_min INTEGER, -- 최소 가격 (원)
    price_max INTEGER, -- 최대 가격 (원)
    is_free BOOLEAN DEFAULT FALSE,
    booking_url TEXT, -- 예매 링크

    -- Curation
    featured_flag BOOLEAN DEFAULT FALSE, -- 추천 이벤트 여부
    curated_score INTEGER DEFAULT 0, -- 큐레이션 점수 (0-100)
    status event_status NOT NULL DEFAULT 'draft',

    -- Duration
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,

    -- Metadata
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    -- Constraints
    CONSTRAINT valid_date_range CHECK (end_date >= start_date),
    CONSTRAINT valid_price_range CHECK (price_max IS NULL OR price_min IS NULL OR price_max >= price_min),
    CONSTRAINT valid_curated_score CHECK (curated_score >= 0 AND curated_score <= 100)
);

CREATE INDEX idx_events_venue ON events(venue_id);
CREATE INDEX idx_events_type ON events(event_type);
CREATE INDEX idx_events_status ON events(status);
CREATE INDEX idx_events_dates ON events(start_date, end_date);
CREATE INDEX idx_events_featured ON events(featured_flag) WHERE featured_flag = TRUE;
CREATE INDEX idx_events_mood_tags ON events USING GIN(mood_tags);
CREATE INDEX idx_events_tags ON events USING GIN(tags);

-- ============================================
-- EVENT_DATETIMES TABLE (공연 회차)
-- ============================================

CREATE TABLE event_datetimes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    datetime TIMESTAMPTZ NOT NULL,
    available_seats INTEGER,
    is_sold_out BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE(event_id, datetime)
);

CREATE INDEX idx_event_datetimes_event ON event_datetimes(event_id);
CREATE INDEX idx_event_datetimes_datetime ON event_datetimes(datetime);

-- ============================================
-- BOOKMARKS TABLE (사용자 북마크)
-- ============================================

CREATE TABLE bookmarks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE(user_id, event_id)
);

CREATE INDEX idx_bookmarks_user ON bookmarks(user_id);
CREATE INDEX idx_bookmarks_event ON bookmarks(event_id);

-- ============================================
-- WEEKEND_BOARD_ITEMS TABLE (주말 추천 보드)
-- ============================================

CREATE TABLE weekend_board_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    event_id UUID REFERENCES events(id) ON DELETE SET NULL, -- 이벤트와 연결 가능 (optional)

    title TEXT NOT NULL,
    content TEXT,
    image_url TEXT,
    scheduled_date DATE NOT NULL, -- 계획한 날짜

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_weekend_board_user ON weekend_board_items(user_id);
CREATE INDEX idx_weekend_board_date ON weekend_board_items(scheduled_date);

-- ============================================
-- PAIRINGS TABLE (이벤트 추천 조합 - Optional)
-- ============================================

CREATE TABLE pairings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id_1 UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    event_id_2 UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    pairing_reason TEXT, -- 조합 이유 (예: "같은 시대 예술", "인접 지역")
    pairing_score INTEGER DEFAULT 0, -- 조합 점수
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT different_events CHECK (event_id_1 != event_id_2),
    UNIQUE(event_id_1, event_id_2)
);

CREATE INDEX idx_pairings_event1 ON pairings(event_id_1);
CREATE INDEX idx_pairings_event2 ON pairings(event_id_2);

-- ============================================
-- FUNCTIONS
-- ============================================

-- Updated_at 자동 갱신 함수
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_user_roles_updated_at BEFORE UPDATE ON user_roles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_venues_updated_at BEFORE UPDATE ON venues
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_weekend_board_items_updated_at BEFORE UPDATE ON weekend_board_items
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- HELPER FUNCTIONS
-- ============================================

-- Check if user is admin
CREATE OR REPLACE FUNCTION is_admin(user_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM user_roles
        WHERE user_roles.user_id = $1 AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Get current user role
CREATE OR REPLACE FUNCTION get_user_role()
RETURNS user_role AS $$
BEGIN
    RETURN (
        SELECT role FROM user_roles
        WHERE user_id = auth.uid()
        LIMIT 1
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
