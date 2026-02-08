# ARTONE 설정 가이드

1주차 목표를 달성하기 위한 단계별 가이드입니다.

## 1단계: Supabase 프로젝트 생성

### 1.1 Supabase 계정 생성 및 프로젝트 생성

1. [Supabase](https://supabase.com)에 접속
2. "Start your project" 클릭
3. 새 프로젝트 생성:
   - Name: ARTONE
   - Database Password: 안전한 비밀번호 설정
   - Region: Northeast Asia (Seoul) - ap-northeast-2 권장
   - Pricing Plan: Free (개발용)

### 1.2 데이터베이스 마이그레이션

프로젝트가 생성되면 (약 2분 소요):

1. Supabase Dashboard > SQL Editor로 이동
2. "New query" 클릭
3. 다음 순서로 SQL 파일 실행:

#### Step 1: 스키마 생성
```sql
-- supabase/migrations/20260129_schema.sql 파일의 내용을 복사하여 실행
```

#### Step 2: RLS 정책 적용
```sql
-- supabase/migrations/20260129_rls.sql 파일의 내용을 복사하여 실행
```

#### Step 3: 샘플 데이터 삽입
```sql
-- supabase/migrations/20260129_seed.sql 파일의 내용을 복사하여 실행
```

### 1.3 Storage 버킷 생성

1. Supabase Dashboard > Storage로 이동
2. "Create bucket" 클릭
3. 다음 버킷 생성:
   - Name: `event-images`
   - Public bucket: ✅ 체크
   - File size limit: 50MB
   - Allowed MIME types: image/*

4. 같은 방식으로 `thumbnails` 버킷 생성

### 1.4 관리자 계정 생성

1. Supabase Dashboard > Authentication > Users로 이동
2. "Add user" 클릭
3. Email/Password 방식으로 관리자 계정 생성
4. 생성된 사용자의 UUID 복사
5. SQL Editor로 이동하여 다음 쿼리 실행:

```sql
INSERT INTO user_roles (user_id, role)
VALUES ('YOUR_USER_UUID_HERE', 'admin');
```

## 2단계: 로컬 환경 설정

### 2.1 환경 변수 설정

1. `.env.local` 파일 생성:

```bash
cp .env.local.example .env.local
```

2. Supabase 프로젝트 설정 가져오기:
   - Supabase Dashboard > Settings > API로 이동
   - Project URL 복사
   - anon/public key 복사

3. `.env.local` 파일 편집:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### 2.2 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000` 접속

## 3단계: 기능 테스트

### 3.1 Admin 콘솔 접속

1. `http://localhost:3000/admin/events` 접속
2. 시드 데이터로 생성된 30개 이벤트 확인

### 3.2 이벤트 생성 테스트

1. "새 이벤트 추가" 버튼 클릭
2. 모든 필드 입력
3. 이미지 업로드 테스트
4. 태그 추가 테스트
5. "이벤트 생성" 버튼 클릭

### 3.3 이벤트 수정/삭제 테스트

1. 목록에서 이벤트 "수정" 클릭
2. 정보 수정 후 저장
3. "이벤트 삭제" 버튼으로 삭제 테스트

## 4단계: Vercel 배포

### 4.1 GitHub 저장소 생성

```bash
git init
git add .
git commit -m "Initial commit: ARTONE v1.0"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/artone.git
git push -u origin main
```

### 4.2 Vercel 배포

1. [Vercel](https://vercel.com)에 로그인
2. "Add New Project" 클릭
3. GitHub 저장소 선택
4. 환경 변수 설정:
   - `NEXT_PUBLIC_SUPABASE_URL`: Supabase 프로젝트 URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase anon key

5. "Deploy" 클릭

### 4.3 배포 확인

1. 배포가 완료되면 Vercel이 제공하는 URL 접속
2. Admin 콘솔 동작 확인
3. 이미지 업로드 및 CRUD 기능 테스트

## 5단계: 프로덕션 체크리스트

### 보안

- [ ] RLS 정책이 모든 테이블에 적용되었는지 확인
- [ ] 관리자 계정의 강력한 비밀번호 사용
- [ ] Supabase API 키가 `.gitignore`에 포함되어 노출되지 않는지 확인

### 성능

- [ ] 이미지 최적화 (Next.js Image 컴포넌트 사용)
- [ ] 인덱스가 올바르게 설정되었는지 확인
- [ ] 데이터베이스 쿼리 성능 모니터링

### 기능

- [ ] 모든 CRUD 작업이 정상 동작
- [ ] 이미지 업로드가 정상 동작
- [ ] 검색 및 필터링이 정상 동작
- [ ] RLS 정책이 올바르게 작동 (일반 사용자는 published만 조회)

## 트러블슈팅

### Supabase 연결 오류

```
Error: Failed to fetch
```

**해결**:
- `.env.local` 파일의 URL과 Key가 정확한지 확인
- Supabase 프로젝트가 정상적으로 실행 중인지 확인

### 이미지 업로드 실패

```
Error: Storage bucket not found
```

**해결**:
- Storage 버킷 `event-images`가 생성되어 있는지 확인
- 버킷이 Public으로 설정되어 있는지 확인

### RLS 정책 오류

```
Error: Row level security violation
```

**해결**:
- 사용자가 관리자 권한을 가지고 있는지 확인
- `user_roles` 테이블에 해당 사용자가 등록되어 있는지 확인

## 다음 단계 (2주차)

- [ ] 사용자 인증 UI 구현
- [ ] 공개 이벤트 목록 페이지
- [ ] 이벤트 상세 페이지
- [ ] 북마크 기능
- [ ] 주말 계획 보드
- [ ] 검색 및 필터 고도화

## 참고 자료

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vercel Deployment](https://vercel.com/docs)
