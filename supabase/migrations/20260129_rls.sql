-- ============================================
-- ARTONE Row Level Security (RLS) Policies
-- ============================================

-- Enable RLS on all tables
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE venues ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_datetimes ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE weekend_board_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE pairings ENABLE ROW LEVEL SECURITY;

-- ============================================
-- USER_ROLES POLICIES
-- ============================================

-- Users can view their own role
CREATE POLICY "Users can view own role"
    ON user_roles FOR SELECT
    USING (auth.uid() = user_id);

-- Only admins can insert/update/delete roles
CREATE POLICY "Admins can manage all roles"
    ON user_roles FOR ALL
    USING (is_admin(auth.uid()));

-- ============================================
-- VENUES POLICIES
-- ============================================

-- Anyone can view venues
CREATE POLICY "Public read access to venues"
    ON venues FOR SELECT
    USING (true);

-- Only admins can insert venues
CREATE POLICY "Admins can insert venues"
    ON venues FOR INSERT
    WITH CHECK (is_admin(auth.uid()));

-- Only admins can update venues
CREATE POLICY "Admins can update venues"
    ON venues FOR UPDATE
    USING (is_admin(auth.uid()));

-- Only admins can delete venues
CREATE POLICY "Admins can delete venues"
    ON venues FOR DELETE
    USING (is_admin(auth.uid()));

-- ============================================
-- EVENTS POLICIES
-- ============================================

-- Public can view published events
CREATE POLICY "Public can view published events"
    ON events FOR SELECT
    USING (
        status = 'published' OR is_admin(auth.uid())
    );

-- Only admins can insert events
CREATE POLICY "Admins can insert events"
    ON events FOR INSERT
    WITH CHECK (is_admin(auth.uid()));

-- Only admins can update events
CREATE POLICY "Admins can update events"
    ON events FOR UPDATE
    USING (is_admin(auth.uid()));

-- Only admins can delete events
CREATE POLICY "Admins can delete events"
    ON events FOR DELETE
    USING (is_admin(auth.uid()));

-- ============================================
-- EVENT_DATETIMES POLICIES
-- ============================================

-- Anyone can view event datetimes (for published events)
CREATE POLICY "Public can view event datetimes"
    ON event_datetimes FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM events
            WHERE events.id = event_datetimes.event_id
            AND (events.status = 'published' OR is_admin(auth.uid()))
        )
    );

-- Only admins can insert event datetimes
CREATE POLICY "Admins can insert event datetimes"
    ON event_datetimes FOR INSERT
    WITH CHECK (is_admin(auth.uid()));

-- Only admins can update event datetimes
CREATE POLICY "Admins can update event datetimes"
    ON event_datetimes FOR UPDATE
    USING (is_admin(auth.uid()));

-- Only admins can delete event datetimes
CREATE POLICY "Admins can delete event datetimes"
    ON event_datetimes FOR DELETE
    USING (is_admin(auth.uid()));

-- ============================================
-- BOOKMARKS POLICIES
-- ============================================

-- Users can view their own bookmarks
CREATE POLICY "Users can view own bookmarks"
    ON bookmarks FOR SELECT
    USING (auth.uid() = user_id);

-- Users can insert their own bookmarks
CREATE POLICY "Users can insert own bookmarks"
    ON bookmarks FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Users can delete their own bookmarks
CREATE POLICY "Users can delete own bookmarks"
    ON bookmarks FOR DELETE
    USING (auth.uid() = user_id);

-- ============================================
-- WEEKEND_BOARD_ITEMS POLICIES
-- ============================================

-- Users can view their own weekend board items
CREATE POLICY "Users can view own weekend board items"
    ON weekend_board_items FOR SELECT
    USING (auth.uid() = user_id);

-- Users can insert their own weekend board items
CREATE POLICY "Users can insert own weekend board items"
    ON weekend_board_items FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Users can update their own weekend board items
CREATE POLICY "Users can update own weekend board items"
    ON weekend_board_items FOR UPDATE
    USING (auth.uid() = user_id);

-- Users can delete their own weekend board items
CREATE POLICY "Users can delete own weekend board items"
    ON weekend_board_items FOR DELETE
    USING (auth.uid() = user_id);

-- ============================================
-- PAIRINGS POLICIES
-- ============================================

-- Anyone can view pairings
CREATE POLICY "Public can view pairings"
    ON pairings FOR SELECT
    USING (true);

-- Only admins can insert pairings
CREATE POLICY "Admins can insert pairings"
    ON pairings FOR INSERT
    WITH CHECK (is_admin(auth.uid()));

-- Only admins can update pairings
CREATE POLICY "Admins can update pairings"
    ON pairings FOR UPDATE
    USING (is_admin(auth.uid()));

-- Only admins can delete pairings
CREATE POLICY "Admins can delete pairings"
    ON pairings FOR DELETE
    USING (is_admin(auth.uid()));

-- ============================================
-- COMMENTS
-- ============================================

COMMENT ON TABLE user_roles IS '사용자 권한 관리 테이블';
COMMENT ON TABLE venues IS '공연장/전시장 정보';
COMMENT ON TABLE events IS '전시/공연 이벤트 정보';
COMMENT ON TABLE event_datetimes IS '공연 회차별 시간 정보';
COMMENT ON TABLE bookmarks IS '사용자 북마크';
COMMENT ON TABLE weekend_board_items IS '사용자의 주말 계획 보드';
COMMENT ON TABLE pairings IS '이벤트 추천 조합';
