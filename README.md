# ERD Cloud MVP (MS SQL Server 2025)

**MS SQL Server 2025**에 최적화된 클라우드 기반 ERD 디자인 도구입니다. React 18, Node.js, Express, 그리고 Prisma를 사용하여 구축되었습니다.

## 🚀 빠른 시작 가이드

### 사전 준비 사항

- **Node.js**: v20 이상
- **MS SQL Server**: 2022/2025 버전 (로컬 또는 Azure)
- **npm**: v10 이상

---

### 1. 백엔드 설정 (`server`)

1.  **server 디렉토리로 이동**:
    ```bash
    cd server
    ```
2.  **의존성 설치**:
    ```bash
    npm install
    ```
3.  **환경 변수 설정**:
    `.env` 파일을 열고 본인의 MS SQL Server 접속 정보에 맞게 `DATABASE_URL`을 수정하세요:
    ```env
    DATABASE_URL="sqlserver://localhost:21433;database=erd_cloud;user=SA;password=YourPassword;encrypt=true;trustServerCertificate=true"
    PORT=5000
    JWT_SECRET="여기에_비밀_키를_입력하세요"
    ```
4.  **데이터베이스 스키마 동기화**:
    Prisma 스키마를 MS SQL Server 인스턴스에 반영합니다:
    ```bash
    npx prisma db push
    ```
5.  **서버 실행**:
    ```bash
    npm run dev
    ```
    _API 서버가 `http://localhost:5000`에서 실행됩니다._

---

### 2. 프론트엔드 설정 (`client`)

1.  **client 디렉토리로 이동**:
    ```bash
    cd client
    ```
2.  **의존성 설치**:
    ```bash
    npm install
    ```
3.  **개발 서버 실행**:
    ```bash
    npm run dev
    ```
    _애플리케이션이 `http://localhost:5173`에서 실행됩니다._

---

## 🛠 주요 기능

- **시각적 ERD 에디터**: 테이블 드래그 앤 드롭, 컬럼 추가/수정/삭제, 관계선 연결.
- **MS SQL Server 최적화**: `UNIQUEIDENTIFIER` (UUID) 및 `DATETIME2` 타입 완벽 지원.
- **SQL 내보내기**: MS SQL Server, MySQL, PostgreSQL용 CREATE TABLE 스크립트(DDL) 생성.
- **클라우드 프로젝트 저장**: 회원가입 후 다이어그램을 클라우드에 저장하고 관리.
- **게스트 모드**: 로그인 없이도 에디터 기능을 체험 가능 (임시 세션).

## 📂 프로젝트 구조

- `client/`: React + Vite + Tailwind + React Flow + Zustand
- `server/`: Node.js + Express + Prisma (ORM) + MS SQL Server
- `plan.md`: 프로젝트 초기 개발 기획서
