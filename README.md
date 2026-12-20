22500093 김서영 / 22500354 성하민 

# Why not Today? (Study Planner) - 공부 플래너

## 1. 프로젝트 소개
todo 플래너는 학습 일정과 할 일을 효율적으로 관리하기 위한 웹 애플리케이션이다.
기존 TODO 리스트를 기반으로 공부할 내용을 추가하고, 카테고리와 마감일을 설정하여 학습 일정을 체계적으로 관리할 수 있도록 개선할 것이다.

## 2. 원본 오픈소스 출처
- 원본 프로젝트: [MDN - todo-react](https://github.com/mdn/todo-react)
License : Mozilla Public License 2.0 (MPL-2.0)
- 팀 프로젝트 저장소: [todoReact_project](https://github.com/26-OSS-teamproject/todoReact_project)

## 3. 주요 기능 및 차별성
### 주요 기능
- 할 일 추가 및 삭제
- 할 일 수정
- 완료 여부 체크
- 전체 및 미완료 항목 필터링

### 차별성
- 카테고리 설정: 할 일에 해당하는 카테고리 지정
- 마감일 설정: 각 할 일의 마감일 입력
- 목록 표시 개선: 카테고리, 할 일, 마감일을 한 줄에 표시
- 검색 기능: 원하는 할 일을 검색
- 수정 기능 개선: 기존에 등록한 할 일의 정보 수정
- 화면 디자인 개선: 입력창과 목록 화면 css 수정
- 카테고리 필터: 카테고리 버튼으로 목록과 달력을 함께 필터링
- D-day 정렬: 다가오는 마감 → 지난 마감 → 날짜 없음 순으로 정렬
- D-day 배지: 남은 날에 따라 배지 색을 구분하고, 완료 항목은 목록 아래로 정렬
- 마감 달력: FullCalendar로 카테고리 색 일정과 공휴일 배경을 표시하고, 일정을 클릭하면 목록의 해당 항목으로 이동
- 공휴일·학기 정보: 공공데이터 특일 정보 API로 다가오는 공휴일 D-day, 종강 D-day, 학기 진행률 표시
- 서버 저장: 추가·수정·삭제·완료 상태를 MockAPI에 저장해 새로고침 후에도 데이터 유지
- 페이지네이션: 10개씩 나누어 목록 표시
- 폼·달력 열고 닫기: + 버튼과 달력 아이콘 버튼으로 필요할 때만 화면에 표시
- 반응형 화면: 모바일 우선으로 Desktop, Tablet, Mobile에 맞게 레이아웃 변경

## 4. 사용 기술 및 CSS Framework
- 언어: JavaScript (ES6+), HTML, CSS
- 라이브러리: React 18, Vite 5
- 활용 라이브러리
  - FullCalendar v6: 마감 달력
  - Axios: 공휴일 API 호출
  - nanoid: 항목 고유 ID 생성
- Open API
  - 공공데이터포털 한국천문연구원 특일 정보 API: 공휴일 조회
  - MockAPI: 할 일 데이터 저장
- CSS Framework: 사용하지 않음 (직접 작성한 CSS, Flexbox, Grid, Media Query로 구현)
- 개발 도구: ESLint, Git, GitHub
- 배포: Vercel

## 5. 설치 및 실행 방법
Node.js가 설치되어 있어야 함.

### 저장소 복제
git clone https://github.com/26-OSS-teamproject/todoReact_project.git

### 프로젝트 폴더 이동
cd todoReact_project

### 패키지 설치
npm install

### 개발 서버 실행
npm run dev
터미널에 표시되는 로컬 주소를 브라우저에서 열어 실행할 수 있다.

## 6. 배포 주소
- Vercel URL : https://todo-react-project-ten.vercel.app/

## 7. 팀원별 담당 기능
22500093 김서영 : 할 일 CRUD 서버 저장, 마감일·카테고리 입력과 수정, 카테고리 필터, 반응형 화면, D-day 정렬 
22500354 성하민 : 제목 검색, 공휴일·종강 D-day·학기 진행률, 마감 달력, D-day 배지와 페이지네이션, 폼·달력 열고 닫기 
