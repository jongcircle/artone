-- ============================================
-- ARTONE Seed Data
-- 30개의 샘플 전시/공연 데이터
-- ============================================

-- ============================================
-- SEED VENUES (10개 장소)
-- ============================================

INSERT INTO venues (id, name, address, district, latitude, longitude, description, image_url, website, phone, capacity) VALUES
(uuid_generate_v4(), '국립중앙박물관', '서울특별시 용산구 서빙고로 137', '용산구', 37.5240, 126.9807, '한국 최대 규모의 국립 박물관', 'https://images.unsplash.com/photo-1566127444979-b3d2b3c3c3c3', 'https://www.museum.go.kr', '02-2077-9000', 5000),
(uuid_generate_v4(), '예술의전당', '서울특별시 서초구 남부순환로 2406', '서초구', 37.4782, 127.0124, '대한민국 대표 복합 문화예술 공간', 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae', 'https://www.sac.or.kr', '02-580-1300', 2500),
(uuid_generate_v4(), '롯데콘서트홀', '서울특별시 송파구 올림픽로 300', '송파구', 37.5115, 127.1059, '세계적 수준의 클래식 전용 콘서트홀', 'https://images.unsplash.com/photo-1519677100203-a0e668c92439', 'https://www.lotteconcerthall.com', '1544-7744', 2000),
(uuid_generate_v4(), '서울시립미술관', '서울특별시 중구 덕수궁길 61', '중구', 37.5656, 126.9753, '서울시가 운영하는 현대미술 중심 미술관', 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e', 'http://sema.seoul.go.kr', '02-2124-8800', 1500),
(uuid_generate_v4(), '세종문화회관', '서울특별시 종로구 세종대로 175', '종로구', 37.5720, 126.9762, '서울의 대표적인 문화예술 공연장', 'https://images.unsplash.com/photo-1518893063132-36e46dbe2428', 'http://www.sejongpac.or.kr', '02-399-1000', 3000),
(uuid_generate_v4(), 'DDP 동대문디자인플라자', '서울특별시 중구 을지로 281', '중구', 37.5664, 127.0090, '현대적 디자인의 복합문화공간', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64', 'https://www.ddp.or.kr', '02-2153-0000', 2000),
(uuid_generate_v4(), '국립현대미술관 서울관', '서울특별시 종로구 삼청로 30', '종로구', 37.5862, 126.9810, '현대미술의 메카', 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3', 'https://www.mmca.go.kr', '02-3701-9500', 1200),
(uuid_generate_v4(), '마이아트뮤지엄', '서울특별시 강남구 테헤란로 518', '강남구', 37.5065, 127.0557, '현대 팝아트와 미디어아트 전문 미술관', 'https://images.unsplash.com/photo-1577083552792-a0d461cb1dd6', 'https://www.myartmuseum.org', '02-540-4240', 800),
(uuid_generate_v4(), '예술의전당 IBK챔버홀', '서울특별시 서초구 남부순환로 2406', '서초구', 37.4783, 127.0120, '소규모 실내악 전용 공연장', 'https://images.unsplash.com/photo-1506157786151-b8491531f063', 'https://www.sac.or.kr', '02-580-1300', 600),
(uuid_generate_v4(), '아트센터 나비', '서울특별시 종로구 종로3길 17', '종로구', 37.5703, 126.9920, '미디어아트 전문 전시 공간', 'https://images.unsplash.com/photo-1561214115-f2f134cc4912', 'http://www.nabi.or.kr', '02-2121-0960', 400);

-- ============================================
-- SEED EVENTS (30개 이벤트)
-- ============================================

-- Get venue IDs for reference
DO $$
DECLARE
    v_venue1 UUID;
    v_venue2 UUID;
    v_venue3 UUID;
    v_venue4 UUID;
    v_venue5 UUID;
    v_venue6 UUID;
    v_venue7 UUID;
    v_venue8 UUID;
    v_venue9 UUID;
    v_venue10 UUID;
BEGIN
    SELECT id INTO v_venue1 FROM venues WHERE name = '국립중앙박물관' LIMIT 1;
    SELECT id INTO v_venue2 FROM venues WHERE name = '예술의전당' LIMIT 1;
    SELECT id INTO v_venue3 FROM venues WHERE name = '롯데콘서트홀' LIMIT 1;
    SELECT id INTO v_venue4 FROM venues WHERE name = '서울시립미술관' LIMIT 1;
    SELECT id INTO v_venue5 FROM venues WHERE name = '세종문화회관' LIMIT 1;
    SELECT id INTO v_venue6 FROM venues WHERE name = 'DDP 동대문디자인플라자' LIMIT 1;
    SELECT id INTO v_venue7 FROM venues WHERE name = '국립현대미술관 서울관' LIMIT 1;
    SELECT id INTO v_venue8 FROM venues WHERE name = '마이아트뮤지엄' LIMIT 1;
    SELECT id INTO v_venue9 FROM venues WHERE name = '예술의전당 IBK챔버홀' LIMIT 1;
    SELECT id INTO v_venue10 FROM venues WHERE name = '아트센터 나비' LIMIT 1;

    -- Exhibition Events (1-15)
    INSERT INTO events (venue_id, title, subtitle, description, event_type, category, mood_tags, tags, image_url, price_min, price_max, is_free, featured_flag, curated_score, status, start_date, end_date) VALUES
    (v_venue1, '고려 왕실의 보물', '천년의 역사를 담다', '고려시대 왕실에서 사용하던 귀중한 유물들을 한자리에서 만나볼 수 있는 특별전', 'exhibition', '역사', ARRAY['elegant', 'traditional'], ARRAY['family-friendly', 'educational'], 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08', 10000, 15000, false, true, 95, 'published', '2026-02-01', '2026-05-31'),
    (v_venue4, '도시의 숨결', '서울의 일상을 담은 현대미술', '현대 작가들이 바라본 서울의 다양한 모습을 사진과 설치미술로 표현', 'exhibition', '현대미술', ARRAY['urban', 'energetic'], ARRAY['instagram-worthy', 'contemporary'], 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5', 5000, 8000, false, true, 88, 'published', '2026-01-15', '2026-04-15'),
    (v_venue7, '백남준: 비디오 아트의 선구자', '미디어아트의 거장을 만나다', '백남준의 대표작들과 함께 미디어아트의 역사를 조명하는 회고전', 'exhibition', '미디어아트', ARRAY['futuristic', 'innovative'], ARRAY['must-see', 'legendary'], 'https://images.unsplash.com/photo-1577648188599-291bb8b831c3', 8000, 12000, false, true, 98, 'published', '2026-01-20', '2026-06-20'),
    (v_venue8, '팝아트 페스티벌', '앤디 워홀부터 현대까지', '팝아트의 거장들과 한국 팝아트 작가들의 작품을 한자리에', 'exhibition', '팝아트', ARRAY['colorful', 'fun'], ARRAY['instagram-worthy', 'date-spot'], 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8', 15000, 20000, false, true, 92, 'published', '2026-02-10', '2026-05-10'),
    (v_venue6, '미래의 디자인', '2026 서울 디자인 비엔날레', '전 세계 디자이너들이 제안하는 미래 도시의 모습', 'exhibition', '디자인', ARRAY['futuristic', 'innovative'], ARRAY['family-friendly', 'interactive'], 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64', 0, 0, true, true, 90, 'published', '2026-03-01', '2026-05-30'),

    (v_venue1, '조선시대 왕의 초상', '어진으로 보는 조선 왕조', '조선시대 왕들의 초상화를 통해 왕권의 상징과 회화 기법을 탐구', 'exhibition', '역사', ARRAY['traditional', 'elegant'], ARRAY['educational', 'historical'], 'https://images.unsplash.com/photo-1580274168652-14e1d11aee3f', 8000, 10000, false, false, 85, 'published', '2026-02-15', '2026-04-30'),
    (v_venue4, '여성 작가전', '그녀들의 이야기', '한국 현대 여성 작가들의 다양한 시각과 목소리', 'exhibition', '현대미술', ARRAY['emotional', 'powerful'], ARRAY['feminist', 'contemporary'], 'https://images.unsplash.com/photo-1577648188599-291bb8b831c4', 6000, 6000, false, true, 87, 'published', '2026-01-25', '2026-03-25'),
    (v_venue7, '추상의 세계', '형태와 색의 조화', '한국과 해외 추상미술의 거장들이 선보이는 기하학적 미학', 'exhibition', '추상미술', ARRAY['calm', 'meditative'], ARRAY['art-lover', 'quiet'], 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea9', 10000, 10000, false, false, 80, 'published', '2026-02-20', '2026-05-20'),
    (v_venue8, '키치 컬렉션', '일상 속 예술', 'B급 감성과 키치 문화를 재해석한 유쾌한 전시', 'exhibition', '팝아트', ARRAY['fun', 'quirky'], ARRAY['instagram-worthy', 'unique'], 'https://images.unsplash.com/photo-1561214115-f2f134cc4913', 12000, 12000, false, false, 75, 'published', '2026-03-05', '2026-04-05'),
    (v_venue10, 'AI 아트 엑스포', '인공지능이 그린 세계', '최신 AI 기술로 창작된 디지털 아트 작품 전시', 'exhibition', '미디어아트', ARRAY['futuristic', 'innovative'], ARRAY['tech-savvy', 'interactive'], 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb', 8000, 8000, false, true, 89, 'published', '2026-02-01', '2026-03-31'),

    (v_venue6, '한글 디자인의 아름다움', '글자, 디자인이 되다', '한글의 조형미를 살린 타이포그래피와 그래픽 디자인', 'exhibition', '디자인', ARRAY['elegant', 'traditional'], ARRAY['educational', 'cultural'], 'https://images.unsplash.com/photo-1558618666-fcd25c85cd65', 5000, 5000, false, false, 82, 'published', '2026-01-10', '2026-04-10'),
    (v_venue4, '자연의 재해석', '에코 아트 프로젝트', '환경 문제를 다룬 생태 예술 작품 전시', 'exhibition', '현대미술', ARRAY['calm', 'reflective'], ARRAY['eco-friendly', 'meaningful'], 'https://images.unsplash.com/photo-1558618666-fcd25c85cd66', 0, 0, true, false, 78, 'published', '2026-02-25', '2026-04-25'),
    (v_venue7, '한국의 단색화', '물질과 정신의 조화', '단색화의 거장들이 보여주는 절제미와 명상의 세계', 'exhibition', '추상미술', ARRAY['meditative', 'calm'], ARRAY['art-lover', 'contemplative'], 'https://images.unsplash.com/photo-1577648188599-291bb8b831c5', 9000, 9000, false, true, 91, 'published', '2026-01-30', '2026-04-30'),
    (v_venue8, '네온사인 갤러리', '밤의 예술', '도시의 네온사인을 예술로 승화시킨 조명 설치 작품', 'exhibition', '설치미술', ARRAY['energetic', 'urban'], ARRAY['instagram-worthy', 'night-view'], 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea0', 10000, 10000, false, false, 84, 'published', '2026-03-10', '2026-05-10'),
    (v_venue1, '불교 미술의 정수', '천 년의 신앙, 천 년의 예술', '삼국시대부터 조선시대까지 불교 미술의 흐름', 'exhibition', '역사', ARRAY['traditional', 'spiritual'], ARRAY['cultural', 'religious'], 'https://images.unsplash.com/photo-1580274168652-14e1d11aee3e', 7000, 7000, false, false, 83, 'published', '2026-02-05', '2026-05-05');

    -- Classical Music Events (16-30)
    INSERT INTO events (venue_id, title, subtitle, description, event_type, category, mood_tags, tags, image_url, price_min, price_max, is_free, featured_flag, curated_score, status, start_date, end_date) VALUES
    (v_venue3, '베토벤 교향곡 전곡 연주', 'KBS교향악단 특별 공연', '베토벤의 9개 교향곡을 모두 듣는 특별한 기회', 'classic_concert', '교향곡', ARRAY['powerful', 'emotional'], ARRAY['must-see', 'legendary'], 'https://images.unsplash.com/photo-1519683109079-d5f539e1542f', 50000, 150000, false, true, 97, 'published', '2026-03-15', '2026-03-22'),
    (v_venue2, '쇼팽 녹턴 전야', '피아니스트 조성진', '세계적 피아니스트 조성진이 들려주는 쇼팽의 밤', 'classic_concert', '피아노', ARRAY['romantic', 'calm'], ARRAY['date-spot', 'world-class'], 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0', 80000, 200000, false, true, 99, 'published', '2026-04-10', '2026-04-12'),
    (v_venue9, '바흐 첼로 모음곡', '첼리스트 정명화', '바흐 무반주 첼로 모음곡 전곡 연주', 'classic_concert', '실내악', ARRAY['meditative', 'elegant'], ARRAY['intimate', 'masterpiece'], 'https://images.unsplash.com/photo-1519683109079-d5f539e1542e', 40000, 80000, false, true, 94, 'published', '2026-03-05', '2026-03-06'),
    (v_venue5, '비발디 사계', '서울시향 봄맞이 콘서트', '사계절의 아름다움을 음악으로 느끼는 시간', 'classic_concert', '바로크', ARRAY['energetic', 'cheerful'], ARRAY['family-friendly', 'spring'], 'https://images.unsplash.com/photo-1507838153414-b4b713384a76', 30000, 70000, false, false, 86, 'published', '2026-03-20', '2026-03-21'),
    (v_venue3, '말러 교향곡 5번', '서울필하모닉 오케스트라', '말러의 대작을 통해 느끼는 장대한 서사', 'classic_concert', '교향곡', ARRAY['powerful', 'emotional'], ARRAY['epic', 'orchestral'], 'https://images.unsplash.com/photo-1519683109079-d5f539e1542d', 40000, 100000, false, true, 90, 'published', '2026-04-15', '2026-04-16'),

    (v_venue9, '모차르트 피아노 협주곡', '실내악 시리즈', '모차르트의 우아함이 빛나는 협주곡', 'classic_concert', '협주곡', ARRAY['elegant', 'cheerful'], ARRAY['classical', 'refined'], 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a1', 35000, 60000, false, false, 81, 'published', '2026-02-28', '2026-03-01'),
    (v_venue2, '드뷔시 & 라벨', '프랑스 인상주의 음악', '몽환적이고 섬세한 프랑스 음악의 세계', 'classic_concert', '인상주의', ARRAY['dreamy', 'calm'], ARRAY['romantic', 'artistic'], 'https://images.unsplash.com/photo-1507838153414-b4b713384a77', 45000, 90000, false, true, 88, 'published', '2026-03-25', '2026-03-26'),
    (v_venue5, '차이콥스키 발레 모음곡', '백조의 호수 & 호두까기 인형', '러시아 발레 음악의 정수', 'classic_concert', '발레 음악', ARRAY['elegant', 'romantic'], ARRAY['family-friendly', 'ballet'], 'https://images.unsplash.com/photo-1519683109079-d5f539e1542c', 25000, 60000, false, false, 84, 'published', '2026-04-05', '2026-04-06'),
    (v_venue3, '브람스 바이올린 협주곡', '바이올리니스트 정경화', '한국 바이올린의 전설이 들려주는 브람스', 'classic_concert', '협주곡', ARRAY['emotional', 'powerful'], ARRAY['legendary', 'masterpiece'], 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a2', 60000, 120000, false, true, 96, 'published', '2026-04-20', '2026-04-21'),
    (v_venue9, '슈베르트 겨울 나그네', '테너 로베르토 알라냐', '슈베르트 가곡의 걸작을 듣는 감동', 'classic_concert', '가곡', ARRAY['melancholic', 'emotional'], ARRAY['intimate', 'vocal'], 'https://images.unsplash.com/photo-1507838153414-b4b713384a78', 50000, 100000, false, false, 85, 'published', '2026-02-18', '2026-02-19'),

    (v_venue2, '라흐마니노프 피아노 협주곡 2번', '피아니스트 손열음', '애절하고 웅장한 러시아 낭만주의', 'classic_concert', '협주곡', ARRAY['romantic', 'powerful'], ARRAY['emotional', 'dramatic'], 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a3', 55000, 110000, false, true, 93, 'published', '2026-03-12', '2026-03-13'),
    (v_venue5, '헨델 메시아', '합창과 오케스트라의 향연', '바로크 시대 최고의 오라토리오', 'classic_concert', '바로크', ARRAY['spiritual', 'powerful'], ARRAY['choral', 'religious'], 'https://images.unsplash.com/photo-1519683109079-d5f539e1542b', 30000, 70000, false, false, 82, 'published', '2026-04-25', '2026-04-26'),
    (v_venue9, '슈만 환상곡', '피아노와 오케스트라의 대화', '낭만주의 음악의 정수', 'classic_concert', '낭만주의', ARRAY['romantic', 'dreamy'], ARRAY['poetic', 'intimate'], 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a4', 38000, 75000, false, false, 79, 'published', '2026-03-30', '2026-03-31'),
    (v_venue3, '스트라빈스키 봄의 제전', '현대음악의 혁명', '20세기 음악사를 바꾼 문제작', 'classic_concert', '현대음악', ARRAY['energetic', 'innovative'], ARRAY['avant-garde', 'revolutionary'], 'https://images.unsplash.com/photo-1519683109079-d5f539e1542a', 45000, 95000, false, true, 89, 'published', '2026-05-10', '2026-05-11'),
    (v_venue2, '멘델스존 한여름 밤의 꿈', '서울시향 가족 음악회', '온 가족이 함께 즐기는 클래식', 'classic_concert', '관현악', ARRAY['cheerful', 'magical'], ARRAY['family-friendly', 'fairy-tale'], 'https://images.unsplash.com/photo-1507838153414-b4b713384a79', 20000, 50000, false, false, 77, 'published', '2026-05-15', '2026-05-16');

END $$;

-- ============================================
-- CREATE FIRST ADMIN USER (for testing)
-- ============================================

-- Note: This will fail if no users exist yet
-- You'll need to create a user first via Supabase Auth, then run:
-- INSERT INTO user_roles (user_id, role) VALUES ('YOUR_USER_ID_HERE', 'admin');

COMMENT ON TABLE events IS 'Seed data includes 15 exhibitions and 15 classical concerts';
