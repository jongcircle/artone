# ARTONE

![CI](https://github.com/jongcircle/artone/actions/workflows/ci.yml/badge.svg)

전시와 클래식 공연을 큐레이션하고 추천하는 플랫폼

## Tech Stack

- **Frontend**: Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **Backend/DB**: Supabase (Postgres, Auth, Storage)
- **Deploy**: Vercel

---

## Quick Start

### 1. 환경 변수 설정

```bash
cp .env.local.example .env.local
```

`.env.local` 파일을 편집:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### 2. 의존성 설치 및 실행

```bash
npm install
npm run dev
```

### 3. 브라우저에서 확인

| URL | 설명 |
|-----|------|
| http://localhost:3000 | 메인 페이지 |
| http://localhost:3000/events | 이벤트 목록 (Public) |
| http://localhost:3000/events/:id | 이벤트 상세 |
| http://localhost:3000/admin | Admin 대시보드 |
| http://localhost:3000/admin/events | 이벤트 관리 |
| http://localhost:3000/admin/venues | 장소 관리 |

---

## Supabase 설정

### 1. 테이블 생성

Supabase Dashboard > SQL Editor에서 순서대로 실행:

```sql
-- 1. 스키마 생성
-- supabase/migrations/20260129_schema.sql 내용 실행

-- 2. RLS 정책 적용
-- supabase/migrations/20260129_rls.sql 내용 실행

-- 3. 샘플 데이터 삽입 (선택)
-- supabase/migrations/20260129_seed.sql 내용 실행
```

### 2. Storage Bucket 생성

Supabase Dashboard > Storage에서:

1. **New bucket** 클릭
2. **Name**: `event-images`
3. **Public bucket**: ON
4. **Create bucket**

### 3. Admin 권한 설정

1. Supabase Auth에서 사용자 생성
2. SQL Editor에서 admin 권한 부여:

```sql
INSERT INTO user_roles (user_id, role)
VALUES ('생성된-user-uuid', 'admin');
```

---

## 프로젝트 구조

```
ARTONE/
├── app/
│   ├── admin/                  # Admin 콘솔
│   │   ├── events/            # 이벤트 CRUD
│   │   │   ├── page.tsx       # 목록
│   │   │   ├── new/           # 생성
│   │   │   └── [id]/          # 수정
│   │   ├── venues/            # 장소 CRUD
│   │   │   ├── page.tsx
│   │   │   ├── new/
│   │   │   └── [id]/
│   │   ├── layout.tsx
│   │   └── page.tsx           # Dashboard
│   ├── events/                 # Public 이벤트
│   │   ├── page.tsx           # 목록
│   │   └── [id]/              # 상세
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx               # 메인
├── lib/
│   ├── supabase.ts            # Supabase Client
│   └── types.ts               # TypeScript Types
├── supabase/
│   └── migrations/
│       ├── 20260129_schema.sql
│       ├── 20260129_rls.sql
│       └── 20260129_seed.sql
└── docs/
    └── WBS.md
```

---

## 주요 기능

### Admin 콘솔 (/admin)

| 기능 | 설명 |
|------|------|
| Dashboard | 통계 (이벤트 수, 상태별 카운트 등) |
| 이벤트 관리 | 전시/공연 CRUD, 검색, 필터 |
| 장소 관리 | 공연장/전시장 CRUD |
| 이미지 업로드 | 메인, 썸네일, 갤러리 (다중) |
| 태그 관리 | 무드 태그, 일반 태그 |
| 큐레이션 | 점수, 추천 플래그, 상태 |

### Public 페이지

| 기능 | 설명 |
|------|------|
| 이벤트 목록 | 공개 이벤트 조회, 타입 필터 |
| 이벤트 상세 | 상세 정보, 장소, 갤러리, 예매 링크 |

---

## 데이터 모델

### Events
```
id            UUID      PK
title         TEXT      제목
event_type    ENUM      exhibition | classic_concert | opera | musical | theater | other
status        ENUM      draft | published | archived
venue_id      UUID      FK → venues
start_date    DATE      시작일
end_date      DATE      종료일
mood_tags     TEXT[]    무드 태그
tags          TEXT[]    일반 태그
image_url     TEXT      메인 이미지
thumbnail_url TEXT      썸네일
gallery_urls  TEXT[]    갤러리 이미지
price_min     INT       최소 가격
price_max     INT       최대 가격
is_free       BOOLEAN   무료 여부
booking_url   TEXT      예매 링크
featured_flag BOOLEAN   추천 여부
curated_score INT       큐레이션 점수 (0-100)
```

### Venues
```
id          UUID    PK
name        TEXT    장소명
address     TEXT    주소
district    TEXT    지역구
latitude    DECIMAL 위도
longitude   DECIMAL 경도
capacity    INT     수용 인원
website     TEXT    웹사이트
phone       TEXT    전화번호
```

### RLS 정책
- **events/venues**: 공개 읽기, admin만 쓰기
- **bookmarks/weekend_board_items**: 본인만 읽기/쓰기

---

## 샘플 데이터

시드 데이터 포함:
- **10개 장소**: 국립중앙박물관, 예술의전당, 롯데콘서트홀 등
- **15개 전시**: 고려 왕실의 보물, 백남준 회고전 등
- **15개 공연**: 베토벤 교향곡 전곡, 쇼팽 녹턴 전야 등

---

## 개발 가이드

### 테스트 실행

```bash
# 단위 테스트
npm test

# E2E 테스트
npm run test:e2e
```

### 코드 품질 검사

```bash
# 린트
npm run lint

# 타입 체크
npx tsc --noEmit
```

---

## Git 워크플로

| 브랜치 | 용도 |
|--------|------|
| `main` | 프로덕션 배포 브랜치 |
| `develop` | 개발 통합 브랜치 |
| `feat/*` | 기능 개발 브랜치 |

1. `develop`에서 `feat/*` 브랜치를 생성합니다.
2. 작업 완료 후 `develop`으로 PR을 생성합니다.
3. CI 체크(lint, typecheck, build, test)가 통과해야 머지할 수 있습니다.
4. 릴리스 시 `develop`에서 `main`으로 PR을 생성합니다.

---

## Vercel 배포

### 1. 환경 변수 설정

Vercel Dashboard > Settings > Environment Variables:

```
NEXT_PUBLIC_SUPABASE_URL=https://...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

### 2. 배포

```bash
# Vercel CLI
npx vercel --prod
```

또는 GitHub 연동 후 자동 배포

---

## License

MIT
