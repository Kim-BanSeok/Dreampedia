# Dreampedia 꿈백과

사용자가 꿈 키워드를 검색하면 관련 꿈해몽을 보여주는 모바일/웹 겸용 앱입니다.

로컬 데이터 기반으로 동작하며, 서버·DB·AI API 없이 오프라인에서도 사용할 수 있습니다.

## 기술 스택

- Expo SDK **54** (Expo Go SDK 54와 호환)
- React Native 0.81
- React 19.1
- TypeScript
- Expo Router
- 로컬 데이터 (`data/dreams.ts`, 244개 꿈해몽)

## 실행 방법

### 의존성 설치

```bash
npm install
```

### 개발 서버 시작

```bash
npm run start
```

Expo 개발 서버가 실행되면 QR 코드를 스캔하거나 단축키로 플랫폼을 선택할 수 있습니다.

### 웹 실행

```bash
npm run web
```

브라우저에서 `http://localhost:8081` 등으로 앱이 열립니다.

### Android 테스트 (Expo Go)

```bash
npm run start
```

1. 스마트폰에 **Expo Go** 앱 설치 (Play Store / App Store)
2. PC와 폰이 **같은 Wi-Fi**에 연결
3. 터미널에 표시된 QR 코드를 Expo Go로 스캔

> 이 프로젝트는 **Expo SDK 54** 기준입니다. Expo Go 앱도 SDK 54 버전이어야 합니다.  
> 버전 불일치 오류가 나면 Expo Go를 업데이트하거나, `npx expo start --clear`로 캐시를 초기화해 보세요.

### Android 에뮬레이터

```bash
npm run android
```

### iOS 테스트

```bash
npm run ios
```

macOS + Xcode 환경에서 iOS 시뮬레이터로 실행할 수 있습니다.

## 주요 기능

- **메인 화면**: 앱 소개, 검색창, 인기 꿈해몽, 카테고리 목록
- **검색**: 키워드로 title, tags, summary, content 검색
- **상세 페이지**: 꿈 제목, 카테고리, 길몽/흉몽/보통, 요약, 해몽, 조언
- **카테고리**: 동물, 돈/재물, 사람, 신체, 자연, 죽음/장례, 이동, 음식
- **즐겨찾기**: UI 버튼만 제공 (저장 기능은 추후 구현 예정)

## 폴더 구조

```
Dreampedia/
├── app/                    # Expo Router 화면
│   ├── _layout.tsx
│   ├── index.tsx           # 메인 (/)
│   ├── search.tsx          # 검색 (/search?q=)
│   ├── dream/[slug].tsx    # 상세 (/dream/[slug])
│   └── category/[name].tsx # 카테고리 (/category/[name])
├── components/             # 재사용 UI 컴포넌트
├── constants/              # 테마, 색상, spacing
├── data/                   # dreams.ts, categories.ts
├── lib/                    # 검색·조회 유틸리티
├── types/                  # TypeScript 타입 정의
└── README.md
```

## 라우팅

| 경로 | 설명 |
|------|------|
| `/` | 메인 화면 |
| `/search?q=검색어` | 검색 결과 |
| `/dream/[slug]` | 꿈해몽 상세 |
| `/category/[name]` | 카테고리별 목록 |

## 추후 개발 예정

- AsyncStorage / Expo SecureStore 기반 즐겨찾기 저장
- 서버 API 및 DB 연동
- 꿈해몽 데이터 확장
- 사용자 맞춤 추천 (로컬 기반)

## 라이선스

Private project.
