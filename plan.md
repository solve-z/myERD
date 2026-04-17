# ERD Cloud (Clone MVP) 기획 문서

## 프로젝트 개요

| 항목 | 내용 |
| --- | --- |
| 프로젝트명 | ERD Cloud (Clone MVP) |
| 유형 | 개인 프로젝트 / 웹 서비스 |
| 목표 | ERDCloud의 핵심 기능을 구현한 클라우드 기반 ERD 편집 도구 |
| 예상 소요 기간 | 약 4~5주 |

---

## 1. 핵심 기능 (MVP 범위)

MVP는 아래 3가지 핵심 기능에 집중하며, 기타 기능은 추후 추가 예정입니다.

### 1-1. 다이어그램 에디터
- 테이블(Entity) 생성 및 삭제
- 컬럼 추가 / 수정 / 삭제 (이름, 타입, PK/FK/NN/UQ 속성)
- 테이블 드래그 앤 드롭 이동
- 관계 연결 (1:1, 1:N, M:N)
- 줌 인/아웃 / 팬(Pan) 기능
- 로컬 스토리지 자동 저장 (비회원용)

### 1-2. 프로젝트 관리
- ERD 프로젝트 생성 / 저장 / 불러오기
- 프로젝트 대시보드 (목록)
- 프로젝트 이름 수정 및 삭제
- 최종 수정일 표시

### 1-3. SQL 내보내기 (Export)
- 현재 ERD → DDL (CREATE TABLE) 자동 생성
- **MS SQL Server 2025** / MySQL / PostgreSQL 방언(Dialect) 옵션
- 클립보드 복사 및 `.sql` 파일 다운로드

---

## 2. 페이지 구조
```
/                    랜딩 페이지 (소개 + 시작하기 버튼)
/login               로그인 / 회원가입
/dashboard           내 프로젝트 목록
/editor              새 ERD 에디터 (임시/게스트)
/editor/:projectId   저장된 ERD 에디터
```

---

## 3. 기술 스택

### 프론트엔드
| 역할 | 기술 |
| --- | --- |
| 프레임워크 | React 18 + Vite |
| 캔버스 / 다이어그램 | React Flow (`@xyflow/react`) |
| 스타일링 | Tailwind CSS |
| 상태 관리 | Zustand |
| 라우팅 | React Router v6 |
| HTTP 클라이언트 | Axios |

### 백엔드
| 역할 | 기술 |
| --- | --- |
| 런타임 | Node.js 20 |
| 프레임워크 | Express.js |
| ORM | Prisma |
| **데이터베이스** | **MS SQL Server 2025** |
| 인증 | JWT (Access Token) |
| 비밀번호 해싱 | bcrypt |

---

## 4. 데이터 모델 (DB 스키마 - MS SQL)

```sql
-- 사용자
CREATE TABLE users (
  id         UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
  email      VARCHAR(255) UNIQUE NOT NULL,
  password   VARCHAR(255) NOT NULL,
  created_at DATETIME2 DEFAULT GETDATE()
);

-- 프로젝트
CREATE TABLE projects (
  id         UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
  user_id    UNIQUEIDENTIFIER REFERENCES users(id) ON DELETE CASCADE,
  name       VARCHAR(255) NOT NULL,
  updated_at DATETIME2 DEFAULT GETDATE(),
  created_at DATETIME2 DEFAULT GETDATE()
);

-- ERD 다이어그램 (전체 상태를 JSON 문자열로 저장)
CREATE TABLE diagrams (
  id         UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
  project_id UNIQUEIDENTIFIER UNIQUE REFERENCES projects(id) ON DELETE CASCADE,
  data       NVARCHAR(MAX) NOT NULL,  -- MS SQL의 JSON 저장용
  updated_at DATETIME2 DEFAULT GETDATE()
);
```

---

## 5. API 설계

### 인증 (Auth)
| 메서드 | 엔드포인트 | 설명 |
| --- | --- | --- |
| POST | `/api/auth/register` | 회원가입 |
| POST | `/api/auth/login` | 로그인 → JWT 반환 |

### 프로젝트 (Project)
| 메서드 | 엔드포인트 | 설명 |
| --- | --- | --- |
| GET | `/api/projects` | 내 프로젝트 목록 조회 |
| POST | `/api/projects` | 새 프로젝트 생성 |
| PATCH | `/api/projects/:id` | 프로젝트 이름 수정 |
| DELETE | `/api/projects/:id` | 프로젝트 삭제 |

### 다이어그램 (Diagram)
| 메서드 | 엔드포인트 | 설명 |
| --- | --- | --- |
| GET | `/api/projects/:id/diagram` | 다이어그램 데이터 조회 |
| PUT | `/api/projects/:id/diagram` | 다이어그램 저장 (Upsert) |

---

## 6. 개발 로드맵

### Phase 1 — 에디터 UI (1-2주차)
- [x] Vite + React + Tailwind 프로젝트 설정
- [x] React Flow 기본 설정 및 커스텀 테이블 노드 컴포넌트
- [x] 컬럼 추가 / 수정 / 삭제 UI
- [x] 엣지(Edge) 연결 및 타입 선택 (1:1 / 1:N / M:N)
- [x] 로컬 스토리지 자동 저장

### Phase 2 — SQL 내보내기 (3-4일)
- [x] Zustand 스토어(노드/엣지) 기반 DDL 생성 로직
- [x] **MS SQL Server** / MySQL / PostgreSQL 지원
- [x] 내보내기 모달 UI 및 복사 기능

### Phase 3 — 백엔드 및 저장 기능 (1주차)
- [x] Express + Prisma + **MS SQL Server** 설정
- [x] 회원가입 / 로그인 API 및 JWT 미들웨어
- [x] 프로젝트 CRUD API
- [x] 다이어그램 저장 / 불러오기 API 연동
- [x] 대시보드 페이지 구현

### Phase 4 — 마무리 및 배포 (3-4일)
- [ ] 배포 설정 (Vercel + Azure/Render)
- [ ] 환경 변수 (`.env`) 설정
- [ ] 버그 수정 및 반응형 UI 보완
