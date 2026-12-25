# 대입 자료실

경기도교육청 진로진학 자료집을 계열별로 정리한 정적 사이트입니다. GitHub Pages로 그대로 올릴 수 있습니다.

## 폴더 구조

```
index.html              허브(첫 화면). 계열·전형 카드 목록
assets/style.css        모든 페이지가 같이 쓰는 스타일(맑은 고딕 계열)
assets/nav.js           왼쪽 메뉴(SITE 목록) — 계열·페이지 추가는 여기서
assets/note.css         자료집·복기·모의면접 전용 모양
assets/config.js        구글폼 제출 주소(비워 두면 제출 버튼이 안 보임)
assets/store.js         기록을 브라우저에 저장·내보내기·불러오기
assets/rec.js, rubric.js  녹음 단추, 면접 채점표
start/                  처음이라면 · 스타트 가이드(영화·영상과를 처음 준비하는 학생용 두 장, 인쇄하면 A4 2쪽)
guide/                  공통 · 면접 준비 나침반 (계열·학교 종류와 상관없는 면접 준비 순서)
  index.html            준비 순서, 뽑아야 하는 이유, 학교 알기, 10문항 묶음 연습, 키워드, 대본, 자세, 하지 말 것, 당일 체크리스트
  js/guide.js           10문항 묶음(SETS), 당일 체크리스트(DAY), 한 문항 뽑기·1분 타이머
workbook/               영화과 입시 자료집 (순서대로 따라 하는 연습장)
  index.html            쓰는 법, 내 진도, 차례, PDF 받기
  part1.html, part2.html  1부 대학 고르기(유형 진단·지원 계획표), 2부 영화 보기(볼 영화 45편 체크)
  story·writing·scenario·scene·image·critique.html  3부 유형별 훈련 여섯 장
  interview.html, exam.html, answers.html  4부 면접과 내 작품, 5부 모의시험, 해설과 출처
  practice.html         문제 뽑기(준비·말하기 타이머, 녹음, 자기 채점, 점수 저장)
  log.html, print.html  영화 기록장, 활동지 A4 인쇄
  film-workbook.pdf     자료집 전체 인쇄용 PDF
  data/problems.js      연습 문제 30개와 채점표 (WB_PROB, WB_RUB)
  data/films.js         볼 영화 45편 (WB_FILMS)
  img/                  이미지 분석 문제의 그림 7장(모두 퍼블릭 도메인, 출처는 answers.html)
record/                 복기 · 모의면접
  index.html            연도별 합격 복기(silgi/data의 복기·기출을 학년도로 묶어 보여 줌)
  mock.html             모의면접 하기, 실제 시험 복기 적기
  list.html             모의면접 기록(목록, 점수 비교, 막힌 질문, 내보내기·불러오기)
  data/qbank.js         모의면접 질문 묶음 (QBANK)
media/                  (4년제) 미디어·영상 · 학종·면접 (학생부종합 면접 중심)
  index.html            개요(숫자 요약 + 핵심 정리 + 세부 페이지 카드)
  schedule.html         2027 면접 일정
  special.html          특성화고졸업자 특별전형
  cuts.html             대학 발표 입결(2026 학종)
  questions.html        질문 유형 분포
  universities.html     대학별 면접 방식
  reviews.html          후기 전체(필터·검색)
  prep.html             준비법 + 공식 자료
  media.js              공통 상수, 출처 문구
  js/*.js               페이지별 표·그래프 그리는 코드
  data/reviews.js       면접후기 196건 (const D)
  data/2027.js          2027 일정·입결·특성화고·대학 메모 (SCHED, CUTS, SPEC, NOTES, NOTES27)
silgi/                  (4년제) 영화·영상 · 실기 (영화과 실기 전형)
  index.html            개요(숫자 요약 + 핵심 정리 + 세부 페이지 카드 + 자료집 속 실기 후기 + 반영한 자료 목록)
  types.html            대학별 실기 유형(단계·시간·배점·유의사항·복기에서 나온 점)
  exams.html            기출·연습 문제(연습 문제 뽑기 + 타이머, 대학별 기출)
  reviews.html          합격 복기·자가진단(필터·검색, 같은 수험생 묶어 보기)
  method.html           분석·작문 방법(이미지·시나리오 분석, 이야기 구술, 작문, 비평)
  interview.html        면접 대비(질문 유형 집계, 면접지 체크리스트, 구술 개념)
  glossary.html         용어 사전(검색·분류)
  history.html          영화사(세계 사조, 한국영화사, 중국·홍콩·대만)
  silgi.js              공통 도우미, 질문 유형 규칙(QT), 출처 문구
  js/*.js               페이지별 코드
  data/schools.js       대학별 실기 유형 (SCH, SCH17)
  data/exams.js         기출 (EX) + 연습 문제 은행 (PRACTICE) + 대진대 2027 공개 문항 (DJ27)
  data/openq.js         대학 공개 문항과 답 준비 가이드 (OPENQ, 면접 대비 페이지)
  data/boki.js          합격 복기 (BK) — 이름 삭제, 요약
  data/jindan.js        면접·실기 자가진단 (JG)
  data/terms.js         용어 사전 (TERMS)
jeonmun/                (전문대) 미디어·영상 면접 (전문대학 수시 면접 전형)
  index.html            개요(숫자 요약 + 면접 일정 + 핵심 정리 + 대학별 표)
  table.html            면접 전형표(모집인원·반영 비율, 필터)
  questions.html        면접 문항(2026 기출·2027 예상, 한 문항 뽑기 + 1분 타이머)
  hugi.html             면접 후기(media/의 후기 자료 중 전문대만)
  silgi.html            실기 유형(silgi/의 자료 중 전문대만: 서울예대·동아방송예대·백석예대·서일대)
  silgi-exams.html      실기 기출·연습
  silgi-reviews.html    실기 합격 복기·자가진단
  jm.js                 공통 도우미, 질문 유형 규칙(QC), 확인 표시, 출처 문구
  js/*.js               페이지별 코드
  data/jm.js            대학(JU), 전형(JT), 문항(JQ)
.nojekyll               GitHub Pages가 파일을 가공하지 않도록
.gitignore              맥(.DS_Store)·윈도우(Thumbs.db) 숨김 파일이 올라가지 않도록
.gitattributes          맥·윈도우를 오가도 줄바꿈이 섞이지 않도록
```

## 자주 하는 작업

- **강조 표시**: 본문에서 `<b>…</b>`는 형광펜 강조, `<b class="warn">…</b>`는 주의(주황색)입니다.
- **고친 내용이 안 보일 때**: 브라우저가 예전 파일을 기억하고 있어서입니다. `assets/`·`guide/`·`media/`·`silgi/`·`jeonmun/`·`workbook/`·`record/` 안의 css·js를 고쳤다면 모든 HTML에서 `?v=20261224a` 같은 숫자를 새 날짜로 바꿔 주세요(예: `?v=20261015`). 그러면 방문자 브라우저도 새 파일을 받습니다.
- **숫자·일정 고치기**: `media/data/2027.js`에서 해당 줄만 고치면 됩니다. 각 배열 위에 열 순서가 주석으로 적혀 있습니다.
- **세부 페이지 추가**: `media/` 안에 새 HTML을 만들고 `assets/nav.js`의 `SITE`에 한 줄 추가하면 모든 페이지 왼쪽 메뉴에 나타납니다. 새 페이지는 기존 페이지(예: `cuts.html`)를 복사해 본문만 바꾸면 메뉴 틀이 그대로 따라옵니다. 개요 페이지(`media/index.html`)의 카드도 하나 추가하세요.
- **새 계열 추가**: `media/` 폴더를 통째로 복사해 이름을 바꾸고(예: `it/`), 데이터와 문구를 바꾼 뒤 허브 `index.html`의 카드 틀(주석)을 채우고, `assets/nav.js`의 `SITE`에서 `soon:true` 항목을 `dir`·`pages`로 바꿉니다.
- **학종과 실기는 폴더를 나눕니다**: 학생부종합(면접) 자료는 `media/`, 실기 전형 자료는 `silgi/`에 넣습니다. 실기 세부 페이지를 만들면 `assets/nav.js`의 `(4년제) 영화·영상 · 실기` 항목 `pages`에 한 줄 추가하고, `silgi/index.html`의 세부 페이지 카드도 하나 추가하세요.
- **실기 자료 고치기**: 대학별 형식은 `silgi/data/schools.js`, 기출은 `silgi/data/exams.js`, 복기는 `silgi/data/boki.js`에서 해당 줄만 고치면 됩니다. 새 복기를 넣을 때는 **학생·면접관 이름, 학번, 출신 고교, 수상 상금처럼 사람을 알아볼 수 있는 내용은 빼고** 요약해 넣으세요.
- **대학 공개 문항 추가**: `silgi/data/openq.js`의 `OPENQ`에 대학 하나를 `{u, d, y, how, qs:[…], tips:[…]}` 묶음으로 추가하면 면접 대비 페이지 맨 위 ‘대학 공개 문항’에 나옵니다. 기출 목록에도 남기려면 `silgi/data/exams.js`의 `EX`에 같은 문항을 넣으세요.
- **2026년(2027학년도) 시험 일정 고치기**: `silgi/data/schools.js`에서 학교마다 `y27`(first 첫 시험일, last 마지막 시험일, rows 일정, how 방식, src 출처)를 고치면 대학별 실기 유형 페이지의 일정표·카드에 같이 반영됩니다. 다음 해에는 새 모집요강으로 값을 바꾸세요.
- **4년제와 전문대 나누기**: 후기·실기 자료는 한 파일에 같이 두고, 페이지가 학교 종류로 걸러 보여 줍니다. 전문대학 이름(앞부분)은 `assets/nav.js`의 `JM_NAMES`에 있습니다. 4년제 탭(`media/`, `silgi/`)은 이 목록에 없는 학교만, 전문대 탭(`jeonmun/`, `<html data-scope="jm">`)은 이 목록의 학교만 보여 줍니다. 새 전문대가 자료에 들어오면 `JM_NAMES`에 이름을 더하세요.
- **전문대 면접 자료 고치기**: `jeonmun/data/jm.js`에서 고칩니다. `JT`(전형)·`JQ`(문항) 위에 열 순서가 주석으로 있습니다. 대학 모집요강으로 대조를 마치면 `JU`에서 그 대학의 `ckT`(전형)·`ckQ`(문항)를 `"o"`로 바꾸고 `src`·`srcQ`에 출처를, `iv`에 면접 일정(first, last, rows, how)을 적으세요. 그러면 ‘공식 확인’ 표시와 개요의 면접 일정표에 나옵니다. 제공받은 엑셀의 원래 출처 이름과 주소는 사이트에 적지 않습니다.
- **실기 링크로 필터 공유**: `silgi/reviews.html?u=서울예대` · `?k=영상 비평` · `?p=A`(같은 수험생) · `?q=로그라인`, `silgi/glossary.html?q=몽타주`.
- **올리지 않은 실기 자료**: 영화 시나리오 원고(저작권), 수업 녹화 영상(수업 장면, 파일당 100MB가 넘어 GitHub에 올릴 수도 없음), 개인 자기소개서는 사이트에 넣지 않았습니다.
- **링크로 필터 공유**: `media/reviews.html?u=건국대학교(서울)` · `?c=시사·AI·미디어 이슈 견해` · `?y=실기` · `?r=불합` · `?q=딥페이크` 처럼 주소에 붙이면 그 조건으로 열립니다.

### 자료집과 모의면접

- **학생 기록은 사이트에 모이지 않습니다**: 모의면접, 문제 점수, 영화 기록은 쓰는 사람의 브라우저에만 저장됩니다. 공용 컴퓨터에서는 ‘기록 옮기기’에서 파일로 내보낸 뒤 지우게 하세요.
- **답안과 기록을 선생님이 받으려면**: 구글폼을 만들고 `assets/config.js`의 따옴표 안에 폼 주소를 넣으세요. 문제 뽑기(`practice`)와 모의면접(`mock`)에 ‘선생님께 제출’ 버튼이 나타납니다. 누르면 쓴 내용이 복사되고 폼이 열립니다.
- **새 합격 복기 넣기**: `silgi/data/boki.js`에 한 묶음을 추가하고 `y`에 학년도를 적으면 합격 복기 페이지와 ‘연도별 합격 복기’에 함께 나옵니다.
- **연습 문제 고치기**: 같은 문제가 세 곳에 있습니다. 챕터 페이지(예: `workbook/story.html`), `workbook/data/problems.js`, 해설 `workbook/answers.html`을 함께 고치세요. `id`는 저장된 점수와 이어져 있으니 바꾸지 마세요.
- **사진으로 바꾸면 좋은 문제**: 지금은 글로 설명한 사진 문제입니다. 직접 찍은 사진을 `workbook/img/`에 넣고 해당 문장 자리에 `<p class="fig"><img src="img/파일이름.jpg" alt="사진 설명"></p>`를 넣으세요. 얼굴이 나오는 학생에게는 웹 공개까지 포함해 동의를 받으세요. (이야기 구술 예제 2장·문제 1·2·3, 작문 문제 2, 모의시험 1·2회)
- **2028학년도 모집요강이 나오면**: `workbook/part1.html`의 대학별 표와 겹치는 날짜, 3부 각 장의 ‘어디서, 어떻게 보나’, `workbook/interview.html`의 대진대 공개 문항, `media/special.html`의 기준학과 표를 고치세요. PDF는 따로 다시 만들어야 합니다.

## 여러 컴퓨터에서 작업하기 (맥·윈도우, GitHub Desktop)

- 작업 시작 전에 **Fetch origin → Pull origin**을 눌러 다른 컴퓨터에서 한 작업을 먼저 받습니다.
- 작업이 끝나면 **Commit to main → Push origin**까지 해야 다른 컴퓨터에서 받을 수 있습니다.
- GitHub 웹에서 "Add files via upload"로 파일을 올리면 같은 이름의 파일이 통째로 덮어써집니다. 되도록 GitHub Desktop으로 올리세요.

## GitHub Pages 올리기

1. 새 저장소를 만들고 이 폴더의 파일을 모두 올립니다(`.nojekyll` 포함).
2. 저장소 Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `(root)`.
3. 1~2분 뒤 `https://<계정>.github.io/<저장소>/` 로 열립니다.

## 공개 범위 주의

GitHub Pages 사이트는 **저장소를 비공개로 해도 주소를 아는 누구나 볼 수 있습니다**(접근 제한은 GitHub Enterprise Cloud 조직에서만 가능). 원 자료집은 학교 계정 전용이므로, 올리기 전에 공개해도 되는 범위인지 확인하세요.
