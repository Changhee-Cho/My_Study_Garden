# My Study Garden

My Study Garden은 학습 내용을 기록하고 학습 습관을 꾸준히 관리할 수
있도록 만든 웹 애플리케이션입니다. 학습 기록을 작성하면 누적 학습 시간과
학습일을 확인할 수 있으며, 기록이 쌓이는 과정에 따라 나만의 정원이
성장하는 형태로 구성했습니다.

SSAFY 17기 사전학습 과제 중 4-2 생성형 AI 활용 과제로 진행한
프로젝트입니다.
<img width="1794" height="897" alt="image" src="https://github.com/user-attachments/assets/4d4f9394-5ba0-4022-82c6-5aba17dc4428" />

## 주요 기능
<img width="1794" height="2509" alt="image" src="https://github.com/user-attachments/assets/49f20696-d132-4bb1-aeea-2f74d45180ba" />

### 학습 기록 관리

-   학습 날짜, 분야, 주제, 학습 시간 및 만족도 기록
-   기존 학습 기록 조회, 수정 및 삭제
-   날짜와 학습 분야를 기준으로 기록 검색 및 필터링
-   JSON 파일로 학습 기록 내보내기 및 가져오기

### 학습 현황 확인

-   누적 학습일과 누적 학습 시간 확인
-   현재 연속 학습일과 최장 연속 학습일 확인
-   분야별 학습 현황 확인
-   학습 기록과 경험치에 따른 성장 단계 표시
-   달력에서 날짜별 학습 기록 확인

### 회원 및 데이터 관리

-   이메일과 비밀번호를 이용한 회원가입 및 로그인
-   회원 이름 및 비밀번호 변경
-   현재 비밀번호 재확인을 통한 회원 탈퇴
-   회원별 학습 데이터 분리 저장

### 프로젝트 구조

``` text
My_Study_Graden/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── localStorage/
│   └── 기존 localStorage 방식 구현 파일
├── prompt/
│   └── 생성형 AI 활용 관련 자료
├── .gitignore
├── firebase-config.example.js
├── firebase.js
├── firestore.rules
├── index.html
└── README.md
```

### 주요 파일 및 디렉터리

  -----------------------------------------------------------------------
  경로                                설명
  ----------------------------------- -----------------------------------
  `index.html`                        현재 배포되는 My Study Garden의
                                      메인 화면과 주요 클라이언트 로직

  `firebase.js`                       Firebase 초기화 및 관련 설정을
                                      관리하는 코드

  `firebase-config.example.js`        Firebase 설정 파일의 작성 형식을
                                      보여주는 예시

  `firestore.rules`                   Firestore 데이터 접근 권한 규칙

  `.github/workflows/deploy.yml`      GitHub Actions를 이용한 GitHub
                                      Pages 자동 배포 설정

  `localStorage/`                     기존 브라우저 localStorage 기반
                                      구현을 보관하는 디렉터리

  `prompt/`                           생성형 AI 활용 과정에서 작성한
                                      프롬프트 및 관련 자료
  -----------------------------------------------------------------------

`localStorage/` 디렉터리는 기존 localStorage 기반 구현을 보관하기 위한
공간입니다. 현재 루트의 `index.html`에서 사용하는 회원 인증 및 학습 기록
저장 방식과는 구분됩니다. 현재 배포 버전은 Firebase Authentication과
Cloud Firestore를 사용합니다.

## 데이터 저장 구조

현재 배포 버전은 Firebase를 이용해 사용자별 데이터를 분리합니다.

``` text
Firestore
└── users
    └── {uid}
        ├── displayName
        ├── email
        └── records
            └── {recordId}
                ├── date
                ├── category
                ├── topic
                ├── minutes
                └── ...
```

-   회원 인증 정보는 Firebase Authentication에서 관리합니다.
-   회원 프로필은 `users/{uid}` 문서에 저장합니다.
-   학습 기록은 `users/{uid}/records/{recordId}` 하위 컬렉션에
    저장합니다.
-   각 사용자는 본인의 UID에 해당하는 데이터에만 접근할 수 있도록
    Firestore 보안 규칙을 적용합니다.

회원 탈퇴 시에는 해당 사용자의 학습 기록과 프로필 문서를 삭제한 뒤
Firebase Authentication 계정을 삭제하도록 구현되어 있습니다.

## 실행 및 배포

이 프로젝트는 GitHub Pages를 통해 정적 웹사이트로 배포합니다. Firebase
설정 파일은 저장소에 직접 포함하지 않고 GitHub Actions 실행 시
Repository Secrets를 이용해 생성합니다.

### 1. Firebase 프로젝트 준비

Firebase Console에서 프로젝트를 생성한 뒤 다음 항목을 설정합니다.

1.  Authentication에서 이메일/비밀번호 로그인 제공업체 활성화
2.  Cloud Firestore 데이터베이스 생성
3.  웹 앱 등록 후 Firebase 설정값 확인
4.  Firestore 규칙에 저장소의 `firestore.rules` 내용 적용
5.  Firebase Authentication의 승인된 도메인에 배포할 GitHub Pages 도메인
    추가

### 2. GitHub Repository Secrets 등록

GitHub 저장소의 Settings → Secrets and variables → Actions에서 다음
Repository Secrets를 등록합니다.

  Secret 이름                      용도
  -------------------------------- ---------------------------
  `FIREBASE_API_KEY`               Firebase 웹 API 키
  `FIREBASE_AUTH_DOMAIN`           Firebase 인증 도메인
  `FIREBASE_PROJECT_ID`            Firebase 프로젝트 ID
  `FIREBASE_STORAGE_BUCKET`        Firebase Storage 버킷
  `FIREBASE_MESSAGING_SENDER_ID`   Firebase 메시징 발신자 ID
  `FIREBASE_APP_ID`                Firebase 웹 앱 ID
  `FIREBASE_MEASUREMENT_ID`        Google Analytics 측정 ID

Firebase 웹 설정값은 클라이언트에서 사용되는 공개 설정 정보입니다. 실제
데이터 보호는 API 키를 비밀로 취급하는 것만으로 이루어지지 않으며,
Firebase Authentication과 Firestore 보안 규칙을 올바르게 설정해야
합니다.

### 3. GitHub Pages 배포 설정

저장소의 Settings → Pages에서 Build and deployment의 Source를
`GitHub Actions`로 설정합니다.

이후 `main` 브랜치에 변경 사항을 push하면
`.github/workflows/deploy.yml`이 실행되어 사이트를 빌드하고 GitHub
Pages에 배포합니다. 필요하면 GitHub Actions 화면에서 수동 실행할 수도
있습니다.

## 보안 및 운영 시 참고 사항

-   Firebase 설정 파일인 `firebase-config.js`는 배포 과정에서 생성하며
    Git 저장소에 커밋하지 않습니다.
-   `.gitignore`에 `firebase-config.js`가 포함되어 있는지 확인합니다.
-   Firestore 보안 규칙은 반드시 Firebase Console에 배포된 상태여야
    합니다.
-   회원 탈퇴는 계정과 학습 데이터를 삭제하는 작업이므로 실제 사용 전에
    테스트 계정으로 확인하는 것이 좋습니다.
-   JSON 백업 파일은 사용자가 별도로 보관해야 하며, 서비스 데이터와
    자동으로 동기화되는 파일은 아닙니다.

## 프로젝트 목적

학습 내용을 단순히 기록하는 데 그치지 않고, 학습 시간과 지속성을
시각적으로 확인하면서 꾸준한 학습 습관을 형성하는 것을 목표로 합니다.
사용자가 매일의 학습 과정을 기록하고 자신의 성장을 확인할 수 있도록
구성했습니다.
