# ARTONE 1주차 MVP - WBS (Work Breakdown Structure)

## 프로젝트 개요
- **목표**: Admin 콘솔에서 전시/공연 입력 → 웹에서 조회 가능한 상태
- **기간**: 5-7일
- **기술 스택**: Next.js 15 + Supabase + Vercel

---

## Phase 1: Database (완료)
| 작업 | 상태 | 파일 |
|------|------|------|
| 1.1 Schema 설계 | ✅ 완료 | `supabase/migrations/20260129_schema.sql` |
| 1.2 RLS 정책 설계 | ✅ 완료 | `supabase/migrations/20260129_rls.sql` |
| 1.3 Seed 데이터 작성 | ✅ 완료 | `supabase/migrations/20260129_seed.sql` |

### Schema 요약
- `venues`: 공연장/전시장 (10개 샘플)
- `events`: 이벤트 (30개 샘플 - 전시 15 + 공연 15)
- `event_datetimes`: 공연 회차
- `bookmarks`: 사용자 북마크
- `weekend_board_items`: 주말 계획 보드
- `pairings`: 이벤트 추천 조합
- `user_roles`: 사용자 권한

---

## Phase 2: Admin Console (완료)
| 작업 | 상태 | 파일 |
|------|------|------|
| 2.1 Admin Layout | ✅ 완료 | `app/admin/layout.tsx` |
| 2.2 Events List | ✅ 완료 | `app/admin/events/page.tsx` |
| 2.3 Event Create | ✅ 완료 | `app/admin/events/new/page.tsx` |
| 2.4 Event Edit | ✅ 완료 | `app/admin/events/[id]/page.tsx` |
| 2.5 Admin Home/Dashboard | ✅ 완료 | `app/admin/page.tsx` |
| 2.6 Venues List | ✅ 완료 | `app/admin/venues/page.tsx` |
| 2.7 Venue Create/Edit | ✅ 완료 | `app/admin/venues/new/page.tsx`, `app/admin/venues/[id]/page.tsx` |
| 2.8 Gallery Images Upload | ✅ 완료 | Event Create/Edit Forms |

---

## Phase 3: Public Pages (완료)
| 작업 | 상태 | 파일 |
|------|------|------|
| 3.1 Home Page | ✅ 완료 | `app/page.tsx` |
| 3.2 Events List (Public) | ✅ 완료 | `app/events/page.tsx` |
| 3.3 Event Detail | ✅ 완료 | `app/events/[id]/page.tsx` |

---

## Phase 4: API & Auth
| 작업 | 상태 | 파일 |
|------|------|------|
| 4.1 Supabase Client | ✅ 완료 | `lib/supabase.ts` |
| 4.2 Type Definitions | ✅ 완료 | `lib/types.ts` |
| 4.3 Auth Helper | ✅ 완료 | `lib/supabase.ts` |
| 4.4 Storage Bucket 설정 | ⏳ 설정 필요 | Supabase Console |

---

## Phase 5: Deployment (완료)
| 작업 | 상태 | 파일 |
|------|------|------|
| 5.1 Environment Variables | ✅ 완료 | `.env.local.example` |
| 5.2 Build 테스트 | ✅ 완료 | 빌드 성공 |
| 5.3 README 작성 | ✅ 완료 | `README.md` |

---

## 남은 작업 우선순위

### 필수 (Must Have)
1. ✅ Admin Dashboard 페이지
2. ✅ Venues 관리 페이지
3. ✅ Public Events 조회 페이지
4. ✅ Gallery 이미지 다중 업로드
5. ✅ README 업데이트

### 권장 (Should Have)
- Featured 필터 기능
- Storage bucket 정책 설정

### 선택 (Nice to Have)
- 페이지네이션
- 이미지 최적화
- 에러 바운더리

---

## 실행 가이드

### 1. Supabase 설정
```bash
# Supabase Dashboard에서:
# 1. SQL Editor로 이동
# 2. 20260129_schema.sql 실행
# 3. 20260129_rls.sql 실행
# 4. 20260129_seed.sql 실행
```

### 2. Storage Bucket 생성
```
Bucket 이름: event-images
Public: Yes
```

### 3. 환경 변수
```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 4. 로컬 실행
```bash
npm install
npm run dev
```

### 5. Admin 접속
- URL: http://localhost:3000/admin
- 권한: Supabase Auth에서 사용자 생성 후 user_roles 테이블에 admin 권한 부여

---

## 체크리스트

- [x] DB 스키마 완료
- [x] RLS 정책 완료
- [x] Seed 데이터 완료
- [x] Admin 이벤트 CRUD
- [x] Admin 대시보드
- [x] Admin 장소 CRUD
- [x] Public 조회 페이지
- [x] Gallery 다중 업로드
- [x] Build 테스트 성공
- [x] README 완성

---

## 완료 일시
2026-02-04

## 다음 단계 (향후 작업)
- Supabase 프로젝트 연결 및 테이블 생성
- Storage Bucket 생성
- Admin 계정 설정
- Vercel 배포
