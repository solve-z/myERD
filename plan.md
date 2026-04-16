# ERD Cloud MVP 기획서

## 프로젝트 개요

| 항목       | 내용                                                         |
| ---------- | ------------------------------------------------------------ |
| 프로젝트명 | ERD Cloud (클론 MVP)                                         |
| 타입       | 개인 프로젝트 / 웹 서비스                                    |
| 목표       | ERDCloud 핵심 기능을 직접 구현한 클라우드 기반 ERD 편집 도구 |
| 예상 기간  | 약 4~5주                                                     |

---

## 1. 핵심 기능 (MVP Scope)

MVP에서는 아래 3가지 기능에 집중한다. 그 외 기능은 이후 버전에서 추가한다.

### 1-1. 다이어그램 에디터

- 테이블(엔티티) 생성 및 삭제
- 컬럼 추가 / 수정 / 삭제 (컬럼명, 타입, PK/FK/NN/UQ 속성)
- 테이블 드래그 이동
- 테이블 간 관계선 연결 (1:1, 1:N, M:N)
- 줌인 / 줌아웃 / 화면 이동(팬)
- 로컬스토리지 자동 임시 저장 (비회원 체험용)

### 1-2. 프로젝트 관리

- ERD 프로젝트 생성 / 저장 / 불러오기
- 프로젝트 목록 대시보드
- 프로젝트 이름 변경 및 삭제
- 마지막 수정일 표시

### 1-3. SQL 내보내기

- 현재 ERD → DDL(CREATE TABLE) 자동 생성
- MySQL / PostgreSQL 방언 선택
- 클립보드 복사 및 `.sql` 파일 다운로드

---

## 2. 페이지 구조

```
/                    랜딩 페이지 (서비스 소개 + 시작하기 버튼)
/login               로그인 / 회원가입
/dashboard           내 프로젝트 목록
/editor              새 ERD 에디터 (비회원 임시)
/editor/:projectId   저장된 ERD 에디터
```

### 페이지별 핵심 UI

#### 랜딩 페이지 (`/`)

- 서비스 한 줄 소개
- "바로 시작하기" 버튼 → 비회원으로 에디터 진입
- "로그인" 버튼 → 저장 기능 사용

#### 대시보드 (`/dashboard`)

- 프로젝트 카드 목록 (이름, 마지막 수정일, 테이블 수)
- 새 프로젝트 생성 버튼
- 프로젝트 카드 우클릭 → 이름 변경 / 삭제 메뉴

#### ERD 에디터 (`/editor/:projectId`)

- 상단 툴바: 프로젝트명, 저장 버튼, SQL 내보내기 버튼, 계정 메뉴
- 좌측 패널: 테이블 목록 사이드바
- 중앙 캔버스: 다이어그램 편집 영역 (React Flow)
- 우측 패널: 선택된 테이블/컬럼 속성 편집 패널

#### SQL 내보내기 모달

- DB 종류 선택 (MySQL / PostgreSQL)
- 생성된 DDL 코드 미리보기
- 복사 / 다운로드 버튼

---

## 3. 기술 스택

### 프론트엔드

| 역할                | 기술                         |
| ------------------- | ---------------------------- |
| 프레임워크          | React 18 + Vite              |
| 캔버스 / 다이어그램 | React Flow (`@xyflow/react`) |
| 스타일              | Tailwind CSS                 |
| 상태 관리           | Zustand                      |
| 라우팅              | React Router v6              |
| HTTP 클라이언트     | Axios                        |

### 백엔드

| 역할          | 기술               |
| ------------- | ------------------ |
| 런타임        | Node.js 20         |
| 프레임워크    | Express.js         |
| ORM           | Prisma             |
| 데이터베이스  | PostgreSQL         |
| 인증          | JWT (Access Token) |
| 비밀번호 해싱 | bcrypt             |

### 인프라 / 배포

| 역할            | 서비스                           |
| --------------- | -------------------------------- |
| 프론트엔드 배포 | Vercel                           |
| 백엔드 배포     | Railway 또는 Render (무료 티어)  |
| 데이터베이스    | Supabase (PostgreSQL, 무료 티어) |

---

## 4. 데이터 모델 (DB 스키마)

```sql
-- 사용자
CREATE TABLE users (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email      VARCHAR(255) UNIQUE NOT NULL,
  password   VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 프로젝트
CREATE TABLE projects (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID REFERENCES users(id) ON DELETE CASCADE,
  name       VARCHAR(255) NOT NULL,
  updated_at TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

-- ERD 다이어그램 (JSON으로 전체 상태 저장)
CREATE TABLE diagrams (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID UNIQUE REFERENCES projects(id) ON DELETE CASCADE,
  data       JSONB NOT NULL,  -- React Flow nodes/edges JSON
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### diagram.data JSON 구조 (예시)

```json
{
  "nodes": [
    {
      "id": "users",
      "type": "tableNode",
      "position": { "x": 100, "y": 150 },
      "data": {
        "tableName": "users",
        "columns": [
          {
            "id": "col-1",
            "name": "id",
            "type": "UUID",
            "pk": true,
            "nn": true
          },
          {
            "id": "col-2",
            "name": "email",
            "type": "VARCHAR(255)",
            "pk": false,
            "nn": true,
            "uq": true
          },
          {
            "id": "col-3",
            "name": "created_at",
            "type": "TIMESTAMP",
            "pk": false,
            "nn": false
          }
        ]
      }
    }
  ],
  "edges": [
    {
      "id": "e-users-posts",
      "source": "users",
      "target": "posts",
      "sourceHandle": "col-1",
      "targetHandle": "col-fk-user",
      "type": "oneToMany"
    }
  ]
}
```

---

## 5. API 설계

### 인증

| Method | Endpoint             | 설명              |
| ------ | -------------------- | ----------------- |
| POST   | `/api/auth/register` | 회원가입          |
| POST   | `/api/auth/login`    | 로그인 → JWT 반환 |

### 프로젝트

| Method | Endpoint            | 설명                  |
| ------ | ------------------- | --------------------- |
| GET    | `/api/projects`     | 내 프로젝트 목록 조회 |
| POST   | `/api/projects`     | 새 프로젝트 생성      |
| PATCH  | `/api/projects/:id` | 프로젝트 이름 수정    |
| DELETE | `/api/projects/:id` | 프로젝트 삭제         |

### 다이어그램

| Method | Endpoint                    | 설명                          |
| ------ | --------------------------- | ----------------------------- |
| GET    | `/api/projects/:id/diagram` | 다이어그램 데이터 조회        |
| PUT    | `/api/projects/:id/diagram` | 다이어그램 전체 저장 (upsert) |

---

## 6. 개발 순서 (단계별 로드맵)

### Phase 1 — 에디터 UI 뼈대 (1~2주)

- [ ] Vite + React + Tailwind 프로젝트 세팅
- [ ] React Flow 기본 세팅 및 커스텀 테이블 노드 컴포넌트 구현
- [ ] 컬럼 추가 / 수정 / 삭제 UI
- [ ] 관계선(edge) 연결 및 타입 선택 (1:1 / 1:N / M:N)
- [ ] 로컬스토리지 자동 저장

### Phase 2 — SQL 내보내기 (3~4일)

- [ ] Zustand 스토어에서 nodes/edges 읽어 DDL 생성 함수 구현
- [ ] MySQL / PostgreSQL 분기 처리
- [ ] 내보내기 모달 UI 및 클립보드 복사

### Phase 3 — 회원 & 저장 기능 (1주)

- [ ] Express + Prisma + PostgreSQL 백엔드 세팅
- [ ] 회원가입 / 로그인 API 및 JWT 미들웨어
- [ ] 프로젝트 CRUD API
- [ ] 다이어그램 저장 / 불러오기 API 연동
- [ ] 대시보드 페이지 구현

### Phase 4 — 마무리 & 배포 (3~4일)

- [ ] Vercel + Railway 배포 세팅
- [ ] 환경변수 설정 (`.env`)
- [ ] 공유 링크 기능 (선택): `/share/:projectId` → 읽기 전용 뷰
- [ ] 버그 수정 및 반응형 대응

---

## 7. 디렉토리 구조 (예시)

```
erd-cloud/
├── client/                  # 프론트엔드 (Vite + React)
│   ├── src/
│   │   ├── components/
│   │   │   ├── TableNode/   # React Flow 커스텀 노드
│   │   │   ├── Toolbar/     # 상단 툴바
│   │   │   ├── Sidebar/     # 좌측 테이블 목록
│   │   │   └── ExportModal/ # SQL 내보내기 모달
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Editor.jsx
│   │   ├── store/
│   │   │   └── useEditorStore.js  # Zustand 스토어
│   │   └── utils/
│   │       └── sqlGenerator.js    # DDL 생성 로직
│   └── package.json
│
└── server/                  # 백엔드 (Express)
    ├── src/
    │   ├── routes/
    │   │   ├── auth.js
    │   │   ├── projects.js
    │   │   └── diagrams.js
    │   ├── middleware/
    │   │   └── authMiddleware.js
    │   └── index.js
    ├── prisma/
    │   └── schema.prisma
    └── package.json
```

---

## 8. MVP 이후 추가 기능 (백로그)

- 실시간 협업 (WebSocket / Yjs)
- ERD 이미지 내보내기 (PNG / SVG)
- DB 연결 후 스키마 역방향 자동 생성 (reverse engineering)
- 버전 히스토리 (변경 이력 저장)
- 댓글 / 메모 기능
- 팀 / 워크스페이스 관리
