22500093 김서영 / 22500354 성하민 

# Why Not Today? - 대학생을 위한 마감 관리 플래너

배포 주소: https://todo-react-project-ten.vercel.app/

1. 프로젝트 소개 : 대학생은 과제, 퀴즈, 시험, 팀플 마감이 여러 과목에 흩어져 있어 남은 기간을 한눈에 보기 어렵다. Why not Today?는 할 일을 카테고리와 마감일로 관리하고, 공휴일과 종강까지 남은 기간을 함께 보여 주어 오늘 할 일을 미루지 않도록 돕는 웹 서비스이다.

2. 원본 오픈소스 URL 및 License
원본 프로젝트:  https://github.com/mdn/todo-react
License: Mozilla Public License 2.0 (MPL 2.0) — LICENSE
팀 저장소: [26-OSS-teamproject/todoReact_project](https://github.com/26-OSS-teamproject/todoReact_project)


4. 주요 기능 및 차별성
4-1. 기존 기능 개선
-  원본 MDN todo-react는 이름만 입력할 수 있었고, 빈 값도 제출되었다. 이를 개선해 할 일을 추가할 때 카테고리와 마감일을 함께 입력하게 했고, 제목이 비어 있으면 알림을 띄워 추가되지 않도록 했다. 수정할 때도 이름·마감일·카테고리를 모두 바꿀 수 있으며, 기존 값이 미리 채워진다.
-  원본은 새로고침하면 데이터가 사라졌지만, MockAPI 서버에 저장하도록 바꿔 다시 열어도 일정이 남는다. 필터에는 기존의 전체·진행 중·완료 외에 카테고리 필터를 추가했고, 이 필터는 목록과 달력에 함께 적용된다.

4-2. 새로 구현한 기능
-  할 일 제목으로 실시간 검색을 할 수 있고, D-day 정렬을 켜면 다가오는 마감, 지난 마감, 마감일 없는 일 순서로 정렬된다. 완료한 일은 항상 목록 맨 아래로 내려가고 회색으로 표시된다. 각 할 일에는 마감까지 남은 날을 D-day 배지로 보여 주며, 급할수록 눈에 띄는 색을 쓴다. 목록은 10개씩 페이지로 나눠 보여 준다.
-  공공데이터포털 특일 정보 API로 다가오는 공휴일과 남은 날을 표시하고, 종강까지 남은 날과 학기 진행률도 함께 보여 준다. 마감 달력은 FullCalendar로 만들었다. 카테고리별 색으로 마감일을 표시하고 공휴일은 배경색으로 구분하며, 달력의 일정을 누르면 해당 할 일이 있는 페이지로 이동해 강조된다. 일정 추가 폼과 달력은 + 버튼과 달력 아이콘으로 필요할 때만 열고 닫을 수 있고, 화면은 휴대폰부터 데스크톱까지 반응형으로 구성했다.

4-3. 차별성 : Why not Today?는 대학생의 마감 관리에 초점을 맞췄다. 시험·퀴즈·과제·팀플·발표 카테고리와 D-day 배지로 급한 일이 먼저 눈에 들어온다. 또 Open API로 공휴일과 종강까지 남은 기간, 학기 진행률을 함께 보여 주어 학기 전체 흐름 속에서 일정을 계획할 수 있다. 목록과 달력이 같은 데이터와 필터를 공유하고, 달력에서 바로 해당 할 일로 이동할 수 있다는 점도 원본과 다른 점이다.



5. 사용 기술 및 CSS Framework
5-1. 사용기술
화면은 React 18로 만들었고, 개발 서버와 빌드에는 Vite 5를 사용했다. 할 일 데이터는 MockAPI(REST API)에 저장하며 fetch로 조회·추가·수정·삭제한다. 공휴일 정보는 공공데이터포털의 한국천문연구원 특일 정보 API(getRestDeInfo)에서 Axios로 받아오고, 응답의 날짜(locdate), 이름(dateName), 공휴일 여부(isHoliday)를 사용한다. 마감 달력은 FullCalendar v6로 구현했으며, 코드는 GitHub로 관리하고 Vercel로 배포했다.

5-2. CSS Framework
CSS Framework(Bootstrap, Tailwind 등)는 사용하지 않았다. 대신 원본 MDN todo-react의 CSS를 유지하고 직접 작성한 CSS를 더했다. index.css에는 정보 카드, D-day 배지, 카테고리 색, 페이지네이션, 달력 스타일을 추가했다. 반응형은 responsive.css로 분리해 모바일 우선으로 작성했고, 640px·900px·360px 기준의 Media Query와 Grid, Flexbox를 사용했다.


6. 실행 방법
Node.js가 설치되어 있어야 한다 (.nvmrc 기준 v26).

bash
# 저장소 복제
git clone https://github.com/26-OSS-teamproject/todoReact_project.git
cd todoReact_project

# 패키지 설치
npm install - 프로젝트 루트(package.json과 같은 위치)에 .env.local 파일을 만들고 공공데이터포털에서 발급받은 Decoding 인증키를 넣는다.

VITE_HOLIDAY_KEY=발급받은_인증키
bash

# 개발 서버 실행
npm run dev

터미널에 표시되는 로컬 주소를 브라우저에서 연다.
.env.local은 GitHub에 올라가지 않는다. Vercel 배포 시에는 Vercel 프로젝트의 Environment Variables에 VITE_HOLIDAY_KEY를 등록한다.

7. 문제 해결 기록
문제	원인	해결
공휴일 API 401 오류	.env.local이 프로젝트 바깥 폴더에 있어 인증키가 비어 있음	프로젝트 루트로 옮기고 개발 서버 재시작
배포 사이트에서 공휴일 404 오류	Vite proxy는 개발 서버에서만 동작	vercel.json에 rewrites 추가
완료 토글 실패	MockAPI가 PATCH를 지원하지 않음	PUT으로 변경하고 할 일 전체 데이터 전송
달력 흰 화면	FullCalendar 패키지 버전 불일치 (v6/v7)	세 패키지를 모두 v6로 통일


8. 팀원별 담당 기능
팀원	담당
김서영	카테고리·마감일 입력과 수정, 카테고리 필터, D-day 정렬, MockAPI 연동, 반응형 CSS
성하민	검색, 특일 정보 Open API 연동, 공휴일·종강 D-day, 학기 진행률, 마감 달력, D-day 배지, 페이지네이션, 달력 클릭 이동, +/달력 아이콘 토글, Vercel 배포
팀원별 브랜치(teamMember1, teamMember2)에서 개발한 뒤 Pull Request로 main에 병합했다.

9. 한계와 향후 개선
한계	개선 방향
1. 앱을 열어야만 마감을 확인할 수 있어서 이메일이나 메세지로 마감 전 알림을 가게한다.
2. 일정을 직접 입력해야 하는 번거로움이 있으므로 학사일정·LMS 연동해 쉽게 학사일정을 관리할 수 있게 한다. 
3. mock API를 사용해 혼자 쓰는 구조이므르 DB를 사용해 여러 사용자가 사용할 수 있게 한다.

